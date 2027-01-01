import './fonts';
import './tokens.css';
import './base.css';
import './site.css';
import { startChoose } from './choose';
import { startCopy } from './copy';
import { startMotion } from './motion';

startMotion();
startCopy();
startChoose();

const canvas = document.querySelector<HTMLCanvasElement>('#wall');
// The links don’t wait for the 3D code. Without it, the flat marks stay.
if (canvas) import('./wall').then(({ startWall }) => startWall(canvas)).catch((error: unknown) => {
  canvas.hidden = true;
  console.error('The 3D wall did not start', error);
});
