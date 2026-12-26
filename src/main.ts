import './styles/visor.css';
import { GameApp } from './core/GameApp';

window.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const uiRoot = document.getElementById('ui-root') as HTMLElement;
  const markersLayer = document.getElementById('markers-layer') as HTMLElement;
  const cracksEl = document.getElementById('visor-cracks') as HTMLElement;

  new GameApp(canvas, uiRoot, markersLayer, cracksEl);
});
