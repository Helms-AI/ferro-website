import * as THREE from 'three/webgpu';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { wanted } from './choose';
import { motion, reducedMotion } from './motion';

/** One scene unit is this many CSS pixels, so a mark can sit exactly where its link is. */
const UNIT = 100;
const STEEL = 0x8e98a8;

interface Item {
  readonly cell: HTMLElement;
  readonly place: HTMLElement;
  readonly group: THREE.Group;
  readonly steel: THREE.MeshPhysicalNodeMaterial;
  readonly hot: THREE.MeshStandardNodeMaterial;
  heat: number;
  lift: number;
  x: number;
  y: number;
}

/** Lamps around the wall, which the steel reflects. */
function studio(): THREE.Scene {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x15181f);
  const panel = (width: number, height: number, strength: number, position: [number, number, number]): void => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1).multiplyScalar(strength), side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    mesh.position.set(...position);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(9, 9, 5, [0, 9, 1]);
  panel(2.2, 14, 9, [-7, 1, 5]);
  panel(0.5, 14, 6, [-2.2, 1, 9]);
  panel(1.4, 14, 7, [7, 1, 5]);
  panel(0.35, 14, 4, [3.4, 1, 9]);
  panel(14, 2, 2, [0, 2, -10]);
  return room;
}

/** Fine lines, as on brushed steel. */
function brushed(): THREE.CanvasTexture {
  const canvas = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
  const pen = canvas.getContext('2d');
  if (pen) for (let y = 0; y < 256; y++) {
    const tone = Math.round(150 + Math.random() * 90);
    pen.fillStyle = `rgb(${tone} ${tone} ${tone})`;
    pen.fillRect(0, y, 256, 1);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/** Turns one path of a mark into a block. The mark is 64 wide, with its middle at 0. */
function block(shapes: readonly THREE.Shape[], depth: number, size: number): THREE.ExtrudeGeometry {
  const turned = (points: readonly THREE.Vector2[]): THREE.Vector2[] => points.map(p => new THREE.Vector2(p.x - 32, 32 - p.y));
  const upright = shapes.map(shape => {
    const copy = new THREE.Shape(turned(shape.getPoints(24)));
    copy.holes.push(...shape.holes.map(hole => new THREE.Path(turned(hole.getPoints(24)))));
    return copy;
  });
  return new THREE.ExtrudeGeometry(upright, { depth, bevelEnabled: true, bevelThickness: 1.1, bevelSize: 1.1, bevelOffset: -1.1, bevelSegments: 3, curveSegments: size });
}

/** Draws every mark as real steel behind its own link. */
export async function startWall(canvas: HTMLCanvasElement): Promise<void> {
  const wall = canvas.parentElement;
  if (!wall) return;
  const renderer = new THREE.WebGPURenderer({ canvas, antialias: true, alpha: false });
  await renderer.init();
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0d12);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 60);
  camera.position.z = 20;
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(studio(), 0.03).texture;
  const lines = brushed();
  lines.repeat.set(1 / 64, 1 / 64);

  const plateLines = brushed();
  plateLines.repeat.set(5, 5);
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardNodeMaterial({ color: 0x14161b, roughness: 0.8, metalness: 0.2, roughnessMap: plateLines, bumpMap: plateLines, bumpScale: 0.4, envMapIntensity: 0.22 }));
  plate.position.z = -0.42;
  plate.receiveShadow = true;
  scene.add(plate);
  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0005;
  scene.add(key, key.target);
  const torch = new THREE.PointLight(0xffffff, 0, 5.5, 0);
  scene.add(torch);

  const loader = new SVGLoader();
  const items: Item[] = [...wall.querySelectorAll<HTMLElement>('li')].flatMap(cell => {
    const place = cell.querySelector<HTMLElement>('.mark');
    const drawing = place?.querySelector('svg');
    if (!place || !drawing) return [];
    const steel = new THREE.MeshPhysicalNodeMaterial({ color: STEEL, metalness: 1, roughness: 0.34, roughnessMap: lines, bumpMap: lines, bumpScale: 0.25 });
    const hot = new THREE.MeshStandardNodeMaterial({ color: 0x7f1414, emissive: 0xdc2626, emissiveIntensity: 0.5, roughness: 0.45 });
    const group = new THREE.Group();
    const markup = new XMLSerializer().serializeToString(drawing).replaceAll('var(--mark)', '#ffffff').replaceAll('var(--hot)', '#ff0000');
    for (const path of loader.parse(markup).paths) {
      const red = path.color.g < 0.5;
      const mesh = new THREE.Mesh(block(path.toShapes(), red ? 17 : 13, 20), red ? hot : steel);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    scene.add(group);
    return [{ cell, place, group, steel, hot, heat: 0, lift: 0, x: Number.NaN, y: 0 }];
  });

  let width = 1, height = 1, last = 0;
  const resize = (): void => {
    width = wall.clientWidth; height = wall.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    Object.assign(camera, { left: -width / 2 / UNIT, right: width / 2 / UNIT, top: height / 2 / UNIT, bottom: -height / 2 / UNIT });
    camera.updateProjectionMatrix();
    const reach = Math.max(width, height) / 2 / UNIT + 1;
    Object.assign(key.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.1, far: 40 });
    key.shadow.camera.updateProjectionMatrix();
    key.position.set(-5, 9, 12);
  };

  const pointer = { x: 0, y: 2, on: 0 };
  const draw = (time: number, still: boolean): void => {
    const step = Math.min(0.05, Math.max(0, time - last));
    last = time;
    const follow = still ? 1 : 1 - Math.exp(-step * 8);
    const frame = canvas.getBoundingClientRect();
    const chosen = wanted.size > 0;
    for (const item of items) {
      const box = item.place.getBoundingClientRect();
      const x = (box.left + box.width / 2 - frame.left - width / 2) / UNIT;
      const y = (height / 2 - (box.top + box.height / 2 - frame.top)) / UNIT;
      const speed = Number.isNaN(item.x) || still ? 0 : Math.hypot(x - item.x, y - item.y);
      const turn = still || Number.isNaN(item.x) ? 0 : Math.max(-0.9, Math.min(0.9, (x - item.x) * 5));
      item.x = x; item.y = y;
      const link = item.cell.querySelector('a');
      const near = link?.matches(':hover, :focus-visible') ?? false;
      const heat = near ? 1 : chosen ? (wanted.has(item.cell) ? 1 : 0) : 0.35;
      item.heat += (heat - item.heat) * follow;
      item.lift += ((near ? 0.35 : 0) + Math.min(0.9, speed * 7) - item.lift) * follow;
      item.hot.emissiveIntensity = 0.1 + item.heat * 1.1;
      item.steel.color.setHex(STEEL).multiplyScalar(chosen && !wanted.has(item.cell) && !near ? 0.42 : 1);
      const scale = box.width / 64 / UNIT * (1 + item.lift * 0.14);
      item.group.scale.setScalar(scale);
      item.group.position.set(x, y, item.lift);
      item.group.rotation.set(-0.3 - motion.pointerY * 0.1, 0.34 + motion.pointerX * 0.16 + turn, 0);
    }
    torch.position.set(pointer.x, pointer.y, 1.7);
    torch.intensity += ((pointer.on && !still ? 2.6 : 0) - torch.intensity) * follow;
    renderer.render(scene, camera);
  };

  let due = 4, seen = true;
  const wake = (): void => { due = 4; };
  const run = (): void => {
    wake();
    void renderer.setAnimationLoop(document.hidden || !seen ? null : (time: number) => {
      if (!reducedMotion.matches) draw(time / 1000, false);
      else if (due > 0) { due--; draw(time / 1000, true); }
    });
  };
  new ResizeObserver(() => { resize(); wake(); }).observe(wall);
  new IntersectionObserver(entries => { seen = entries.some(entry => entry.isIntersecting); run(); }).observe(wall);
  wall.addEventListener('pointermove', event => {
    const frame = canvas.getBoundingClientRect();
    Object.assign(pointer, { x: (event.clientX - frame.left - width / 2) / UNIT, y: (height / 2 - (event.clientY - frame.top)) / UNIT, on: event.pointerType === 'mouse' ? 1 : 0 });
  }, { passive: true });
  wall.addEventListener('pointerleave', () => { pointer.on = 0; });
  for (const kind of ['change', 'focusin', 'focusout', 'pointerover']) wall.addEventListener(kind, wake);
  document.addEventListener('visibilitychange', run);
  reducedMotion.addEventListener('change', run);
  resize();
  run();
  wall.dataset['ready'] = '';
}
