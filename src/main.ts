import '@fontsource-variable/archivo/wdth.css';
import './styles/ui.css';
import { GameApp } from './core/GameApp';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiRoot = document.getElementById('ui-root') as HTMLElement;
  const markersLayer = document.getElementById('markers-layer') as HTMLElement;
  const cracksEl = document.getElementById('visor-cracks') as HTMLElement;

  const app = new GameApp(canvas, uiRoot, markersLayer, cracksEl);
  if (import.meta.env.DEV) Object.assign(window, { __app: app });
});
