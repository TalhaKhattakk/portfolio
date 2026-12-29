'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from '@/lib/gsap';
import { findCommand, findEgg, NOT_FOUND } from '@/lib/keyboard-commands';
import { KeyboardModel } from './keyboard-model';

const FOV = 28;
const MAX_PIXEL_RATIO = 1.75;
// The area that reacts to the mouse and to taps, in keyboard units
const KEYS = { y: 0.36, z: 0.35, halfWidth: 6.5, halfDepth: 2.7 };

function light(x: number, y: number, z: number, intensity: number, color: string) {
  const l = new THREE.DirectionalLight(color, intensity);
  l.position.set(x, y, z);
  return l;
}

/** Three soft light panels, which the metal and the glass reflect. */
function reflections(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  const panel = (x: number, y: number, z: number, w: number, h: number, intensity: number, color: string) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide, toneMapped: false }),
    );
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(0, 6, -6, 14, 2, 2.2, '#ffffff');
  panel(-8, 2, -1, 8, 1.5, 2, '#cfd9e6');
  panel(8, 2, -1, 8, 1.5, 2, '#cfd9e6');
  const generator = new THREE.PMREMGenerator(renderer);
  const target = generator.fromScene(room);
  generator.dispose();
  room.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    o.geometry.dispose();
    o.material.dispose();
  });
  return target;
}

/** Turns key presses into typing, page links and the hidden words. */
function createTyping(model: KeyboardModel) {
  let timer = 0;
  let lastKey = -Infinity;

  /** Follows the page's own link, which keeps the smooth scrolling and page transitions. */
  const follow = (href: string, delay: number) => {
    timer = window.setTimeout(() => {
      const link = document.querySelector<HTMLAnchorElement>(`a[href="${href}"]`);
      if (link) link.click();
      else window.location.assign(href);
    }, delay);
  };

  const hatch = (egg: NonNullable<ReturnType<typeof findEgg>>) => {
    if (egg === 'play') return model.startGame();
    if (egg === 'coffee') {
      model.say('Too much coffee!', 4);
      return model.goWild(4);
    }
    if (egg === 'party') {
      model.say('Party time!', 6);
      return model.party(6);
    }
    model.cheer();
    if (egg === 'hello') return model.say('Hey, nice to meet you', 4);
    model.say("Great, let's talk", 4);
    follow('/#contact', 1400);
  };

  /** A finished word opens its section or project after a short pause, or at once with Enter. */
  const press = (id: string, char?: string) => {
    if (model.playing) return model.hit(id);
    const before = model.typed;
    if (!model.type(id, true, char)) return;
    clearTimeout(timer);
    const enter = id === 'enter';
    const word = enter ? before : model.typed;
    const command = findCommand(word);
    const egg = findEgg(word);
    if (!command && !egg) {
      if (enter && before.trim()) model.say(NOT_FOUND);
      return;
    }
    const open = () => {
      if (egg) return hatch(egg);
      if (!command) return;
      model.say(`Opening ${command.label}`);
      follow(command.href, 450);
    };
    if (enter) open();
    else timer = window.setTimeout(open, 600);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const id = e.key.toLowerCase();
    // Leave form fields, the open menu, and Enter or Space on a focused link or button alone
    const focused = document.activeElement;
    if (focused?.closest('input, textarea, select, dialog[open]')) return;
    if (focused && focused !== document.body && (id === 'enter' || id === ' ')) return;
    // Space scrolls the page unless the visitor is in the middle of typing
    if (id === ' ') {
      const typing = model.typed && e.timeStamp - lastKey < 2000;
      if (!typing && !model.playing) return;
      e.preventDefault();
    }
    if (id.length === 1) lastKey = e.timeStamp;
    press(id, e.key);
  };

  return { press, onKeyDown, cancel: () => clearTimeout(timer) };
}

/** Builds the scene inside `holder` and returns a function that removes it again. */
function mountKeyboard(holder: HTMLElement, calm: boolean, onFail: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const canvas = renderer.domElement;
  canvas.className = 'page-in block h-full w-full touch-pan-y';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 120);
  const rig = new THREE.Group();
  const environment = reflections(renderer);
  scene.environment = environment.texture;
  scene.add(
    rig,
    new THREE.AmbientLight('#ffffff', 0.5),
    light(0, 4, 12, 0.9, '#f1f4f8'),
    light(0, 9, 4, 2.1, '#ffffff'),
    light(8, 3, -7, 2.4, '#dbe4f0'),
    light(-8, 3, -7, 2.4, '#dbe4f0'),
  );

  const page = new AbortController();
  const mouse = { x: 0, y: 0 };
  let model: KeyboardModel | null = null;
  let stopWatching = () => {};
  let stale = true; // something other than the model needs a new picture

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = holder;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const half = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const distance = Math.max(7.9 / (half * camera.aspect), 4.5 / half);
    camera.position.set(0, distance * 0.72, distance * 0.7);
    camera.lookAt(0, 0, 0);
    // Resizing clears the canvas, so it is filled again before the browser shows it
    if (model) renderer.render(scene, camera);
  };

  const frame = (_time: number, deltaTime: number) => {
    if (!model) return;
    const delta = deltaTime / 1000;
    const scroll = window.scrollY;
    let changed = model.update(delta, scroll) || stale;

    const progress = calm ? 0 : Math.min(scroll / window.innerHeight, 1);
    const ease = calm ? 1 : 1 - Math.exp(-5 * Math.min(delta, 0.05));
    const turn = (calm ? 0 : mouse.x * 0.07) - rig.rotation.y;
    const tilt = (calm ? 0 : mouse.y * 0.06) + progress * 0.35 - rig.rotation.x;
    if (Math.abs(turn) + Math.abs(tilt) > 0.0002) {
      rig.rotation.y += turn * ease;
      rig.rotation.x += tilt * ease;
      changed = true;
    }
    // A still keyboard costs nothing: a new picture is only drawn when something moved
    if (!changed) return;
    stale = false;
    renderer.render(scene, camera);
  };

  const start = (m: KeyboardModel) => {
    model = m;
    resize();
    holder.append(canvas);

    const typing = createTyping(m);
    const raycaster = new THREE.Raycaster();
    const point = new THREE.Vector2();
    const inverse = new THREE.Matrix4();
    const surface = new THREE.Plane(new THREE.Vector3(0, 1, 0), -KEYS.y);
    const spot = new THREE.Vector3();
    /** Where on the keys the pointer is, or null when it is beside them. */
    const locate = (e: PointerEvent) => {
      point.set((e.offsetX / canvas.clientWidth) * 2 - 1, 1 - (e.offsetY / canvas.clientHeight) * 2);
      raycaster.setFromCamera(point, camera);
      raycaster.ray.applyMatrix4(inverse.copy(rig.matrixWorld).invert());
      const hit = raycaster.ray.intersectPlane(surface, spot);
      return hit && Math.abs(hit.x) < KEYS.halfWidth && Math.abs(hit.z - KEYS.z) < KEYS.halfDepth ? hit : null;
    };
    const { signal } = page;
    canvas.addEventListener('pointermove', (e) => m.setHover(e.pointerType === 'mouse' ? locate(e) : null), { signal, passive: true });
    canvas.addEventListener('pointerleave', () => m.setHover(null), { signal });
    canvas.addEventListener('pointerdown', (e) => {
      const at = locate(e);
      const id = at && m.keyAt(at.x, at.z);
      if (id) typing.press(id);
    }, { signal });
    canvas.addEventListener('webglcontextrestored', () => { stale = true; }, { signal });

    const resizes = new ResizeObserver(resize);
    resizes.observe(holder);

    // Nothing runs while the keyboard is out of sight
    let live: AbortController | null = null;
    const rest = () => {
      live?.abort();
      live = null;
      gsap.ticker.remove(frame);
      typing.cancel();
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return rest();
      if (live) return;
      live = new AbortController();
      window.addEventListener('keydown', typing.onKeyDown, { signal: live.signal });
      window.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        mouse.x = (e.clientX / innerWidth) * 2 - 1;
        mouse.y = (e.clientY / innerHeight) * 2 - 1;
      }, { signal: live.signal, passive: true });
      gsap.ticker.add(frame);
    });
    visibility.observe(holder);
    stopWatching = () => {
      resizes.disconnect();
      visibility.disconnect();
      rest();
    };
  };

  const font = getComputedStyle(document.documentElement).getPropertyValue('--font-inter');
  const build = async () => {
    await document.fonts.load(`450 72px ${font}`).catch(() => {});
    if (page.signal.aborted) return;
    const built = new KeyboardModel(font, renderer.capabilities.getMaxAnisotropy(), calm);
    rig.add(built.group);
    // Shaders are prepared in the background, so the page does not stutter while loading
    await renderer.compileAsync(scene, camera);
    if (page.signal.aborted) built.dispose();
    else start(built);
  };
  build().catch(onFail);

  return () => {
    page.abort();
    stopWatching();
    model?.dispose();
    environment.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}

export default function KeyboardScene({ calm, onFail }: { calm: boolean; onFail: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      return mountKeyboard(holder.current!, calm, onFail);
    } catch {
      onFail(); // no 3D support
    }
  }, [calm, onFail]);
  return <div ref={holder} className="h-full w-full" aria-hidden="true" />;
}
