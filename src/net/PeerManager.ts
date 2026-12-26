import Peer, { DataConnection } from 'peerjs';
import { ALL_ROLES, LobbyPlayerInfo, NetMessage, ScientistRole } from './protocol';

const PEER_PREFIX = 'zp-bulaksumur-2345-room-';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export type SessionMode = 'none' | 'solo' | 'host' | 'client';

export class PeerManager {
  mode: SessionMode = 'none';
  localId = 'local-host';
  roomCode = 'SOLO';
  private peer: Peer | null = null;
  private hostConn: DataConnection | null = null;
  private clientConns = new Map<string, DataConnection>();

  onMessage: ((senderId: string, msg: NetMessage) => void) | null = null;
  onClientDisconnect: ((clientId: string) => void) | null = null;
  onHostDisconnected: ((reason: string) => void) | null = null;

  private randomCode(): string {
    let s = '';
    for (let i = 0; i < 4; i++) {
      s += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
    }
    return s;
  }

  private getIceConfig() {
    const iceServers: RTCIceServer[] = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ];
    const turnUrl = import.meta.env.VITE_TURN_URL as string | undefined;
    const turnUser = import.meta.env.VITE_TURN_USER as string | undefined;
    const turnPass = import.meta.env.VITE_TURN_PASS as string | undefined;
    if (turnUrl && turnUser && turnPass) {
      iceServers.push({ urls: turnUrl, username: turnUser, credential: turnPass });
    }
    return { iceServers };
  }

  startSolo(): void {
    this.shutdown();
    this.mode = 'solo';
    this.localId = 'solo-host';
    this.roomCode = 'SOLO';
  }

  async startHost(): Promise<string> {
    this.shutdown();
    this.mode = 'host';

    return new Promise((resolve, reject) => {
      let attempts = 0;
      const tryCreate = () => {
        attempts++;
        const code = this.randomCode();
        const fullPeerId = PEER_PREFIX + code;
        const p = new Peer(fullPeerId, {
          debug: 0,
          config: this.getIceConfig()
        });

        p.on('open', () => {
          this.peer = p;
          this.localId = 'host';
          this.roomCode = `UGM-${code}`;
          this.bindHostEvents(p);
          resolve(this.roomCode);
        });

        p.on('error', (err) => {
          if (err.type === 'unavailable-id' && attempts < 5) {
            p.destroy();
            tryCreate();
          } else if (!this.peer) {
            p.destroy();
            reject(new Error(`Gagal membuka sinyal PeerJS: ${err.type}`));
          }
        });
      };
      tryCreate();
    });
  }

  private bindHostEvents(p: Peer): void {
    p.on('connection', (conn) => {
      const cid = conn.peer;
      conn.on('open', () => {
        if (this.clientConns.size >= 4) {
          conn.send({ type: 'JOIN_REJECT', reason: 'Room ekspedisi penuh (Maksimal 5 Ilmuwan).' } satisfies NetMessage);
          setTimeout(() => conn.close(), 250);
          return;
        }
        this.clientConns.set(cid, conn);
      });

      conn.on('data', (raw) => {
        if (raw && typeof raw === 'object' && 'type' in raw) {
          this.onMessage?.(cid, raw as NetMessage);
        }
      });

      conn.on('close', () => {
        if (this.clientConns.has(cid)) {
          this.clientConns.delete(cid);
          this.onClientDisconnect?.(cid);
        }
      });

      conn.on('error', () => {
        if (this.clientConns.has(cid)) {
          this.clientConns.delete(cid);
          this.onClientDisconnect?.(cid);
        }
      });
    });
  }

  async joinRoom(rawInputCode: string, playerName: string, preferredRole: ScientistRole): Promise<void> {
    this.shutdown();
    this.mode = 'client';

    const cleaned = rawInputCode.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^UGM/, '');
    if (cleaned.length !== 4) {
      throw new Error('Kode room harus 4 karakter (contoh: UGM-K7M9 atau K7M9).');
    }
    const targetPeerId = PEER_PREFIX + cleaned;
    this.roomCode = `UGM-${cleaned}`;

    return new Promise((resolve, reject) => {
      let settled = false;
      const p = new Peer({
        debug: 0,
        config: this.getIceConfig()
      });

      const timeout = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          this.shutdown();
          reject(new Error('Waktu koneksi habis. Pastikan kode UGM-XXXX benar dan Host sedang membuka lobby.'));
        }
      }, 10000);

      p.on('open', (myId) => {
        this.peer = p;
        this.localId = myId;
        const conn = p.connect(targetPeerId, { reliable: true });

        conn.on('open', () => {
          this.hostConn = conn;
          conn.send({
            type: 'JOIN_REQ',
            name: playerName,
            preferredRole
          } satisfies NetMessage);
        });

        conn.on('data', (raw) => {
          if (!raw || typeof raw !== 'object' || !('type' in raw)) return;
          const msg = raw as NetMessage;
          if (msg.type === 'JOIN_REJECT') {
            if (!settled) {
              settled = true;
              clearTimeout(timeout);
              this.shutdown();
              reject(new Error(msg.reason));
            }
            return;
          }
          if (msg.type === 'LOBBY_STATE' && !settled) {
            settled = true;
            clearTimeout(timeout);
            resolve();
          }
          this.onMessage?.('host', msg);
        });

        conn.on('close', () => {
          if (this.mode === 'client') {
            this.onHostDisconnected?.('Sinyal Host terputus.');
          }
        });
      });

      p.on('error', (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timeout);
          this.shutdown();
          reject(new Error(`Koneksi gagal (${err.type}). Cek kode room Host.`));
        }
      });
    });
  }

  sendToHost(msg: NetMessage): void {
    if (this.mode === 'host' || this.mode === 'solo') {
      this.onMessage?.(this.localId, msg);
    } else if (this.mode === 'client' && this.hostConn?.open) {
      this.hostConn.send(msg);
    }
  }

  broadcastFromHost(msg: NetMessage): void {
    if (this.mode !== 'host') return;
    for (const conn of this.clientConns.values()) {
      if (conn.open) {
        conn.send(msg);
      }
    }
  }

  sendToClient(clientId: string, msg: NetMessage): void {
    const conn = this.clientConns.get(clientId);
    if (conn?.open) {
      conn.send(msg);
    }
  }

  static pickFreeRole(existing: LobbyPlayerInfo[], preferred: ScientistRole): ScientistRole {
    const taken = new Set(existing.map((p) => p.role));
    if (!taken.has(preferred)) return preferred;
    for (const r of ALL_ROLES) {
      if (!taken.has(r)) return r;
    }
    return preferred;
  }

  shutdown(): void {
    for (const c of this.clientConns.values()) {
      try { c.close(); } catch { /* ignore */ }
    }
    this.clientConns.clear();
    if (this.hostConn) {
      try { this.hostConn.close(); } catch { /* ignore */ }
      this.hostConn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch { /* ignore */ }
      this.peer = null;
    }
    this.mode = 'none';
  }
}
