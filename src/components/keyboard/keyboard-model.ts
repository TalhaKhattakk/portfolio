import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { HINTS } from '@/lib/keyboard-commands';

/**
 * A mechanical keyboard built entirely in code. One key unit is 1 world unit.
 * The scene only feeds it time, pointer position and typed characters.
 */
const SILVER = '#d5dae1';
const SNOW = '#f4f5f7';
const INK = '#0e0f11';
const MAX_TEXT = 22;
const OWNER = 'Talha Khattak';
// Seconds the name and then a hint stay on the screen while nobody is typing
const NAME_TIME = 6;
const HINT_TIME = 3.5;
// Seconds a letter takes to light up on the screen
const LETTER_TIME = 0.16;
const GAME_TIME = 15;
const TARGET = '#3f86ff';

type KeyDef = { id: string; label: string; w: number };
type Key = {
  id: string;
  x: number;
  z: number;
  w: number;
  caps: THREE.InstancedMesh; // all keys of this width, and this key's place among them
  index: number;
  letter: number; // place among the letters, or -1 for a blank key
  tint: THREE.Color;
  tinted: boolean; // glows in another colour than silver
  glow: number;
  scale: number;
  y: number;
  v: number;
  held: number;
  delay: number;
};
type Wave = { x: number; z: number; start: number };
type Game = { start: number; end: number; score: number; target: string };

const letters = (s: string): KeyDef[] => [...s].map((c) => ({ id: c.toLowerCase(), label: c, w: 1 }));
const ROWS: KeyDef[][] = [
  [{ id: 'escape', label: 'esc', w: 1 }, ...letters('1234567890'), { id: 'backspace', label: 'del', w: 1.5 }],
  [{ id: 'tab', label: 'tab', w: 1.25 }, ...letters('QWERTYUIOP'), { id: '-', label: '-', w: 1.25 }],
  [{ id: 'capslock', label: 'caps', w: 1.5 }, ...letters('ASDFGHJKL'), { id: 'enter', label: 'enter', w: 2 }],
  [{ id: 'shift', label: 'shift', w: 2 }, ...letters('ZXCVBNM,.'), { id: '/', label: '/', w: 1.5 }],
  [
    { id: 'control', label: 'ctrl', w: 1.25 },
    { id: 'alt', label: 'alt', w: 1.25 },
    { id: ' ', label: '', w: 6.5 },
    { id: 'fn', label: 'fn', w: 1.25 },
    { id: 'arrowleft', label: '<', w: 1.125 },
    { id: 'arrowright', label: '>', w: 1.125 },
  ],
];
const NAME = new Set(['t', 'a', 'l', 'h']);
const ROW_WIDTH = 12.5;

function capGeometry(w: number) {
  const g = new RoundedBoxGeometry(w - 0.07, 0.72, 0.93, 4, 0.1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = (p.getY(i) + 0.36) / 0.72; // 0 at the bottom, 1 at the top
    p.setX(i, p.getX(i) * (1 - (0.2 * t) / w));
    p.setZ(i, p.getZ(i) * (1 - 0.2 * t));
  }
  return g;
}

function canvasTexture(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { ctx: canvas.getContext('2d')!, texture };
}

const LETTER_CELL = 128;
const LETTER_GRID = 8;

/** Lets every key in a group glow in its own colour. */
function glowPerKey(material: THREE.MeshStandardMaterial) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 glow;\nvarying vec3 vGlow;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vGlow;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vGlow;');
  };
  return material;
}

/** Lets every letter in a group show its own cell of the shared picture. */
function cellPerLetter(material: THREE.MeshBasicMaterial) {
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 cell;')
      .replace('#include <uv_vertex>', `#include <uv_vertex>\nvMapUv = (uv + cell) / ${LETTER_GRID.toFixed(1)};`);
  };
  return material;
}

export class KeyboardModel {
  readonly group = new THREE.Group();
  private keys: Key[] = [];
  private byId = new Map<string, Key>();
  private letters!: THREE.InstancedMesh;
  private matrix = new THREE.Matrix4();
  private waves: Wave[] = [];
  private time = 0;
  private lastAction = 0;
  private hover: { x: number; z: number } | null = null;
  private text = '';
  private userTyped = false;
  private restAt = Infinity; // when the screen goes back to the name
  private idleSince = Infinity;
  private intro = [...'talha'];
  private drawn = '';
  private shown = ''; // text on the screen, and when each of its letters appeared
  private born: number[] = [];
  private caretX = 0;
  private caretAt = 0;
  private panel: HTMLCanvasElement;
  private game: Game | null = null;
  private wildUntil = 0;
  private partyUntil = 0;
  private knob = new THREE.Group();
  private display;

  constructor(
    private font: string,
    anisotropy: number,
    private calm: boolean,
  ) {
    const body = new THREE.MeshStandardMaterial({ color: '#3b3e44', metalness: 0.75, roughness: 0.38 });
    const deck = new THREE.MeshStandardMaterial({ color: '#08090a', metalness: 0.3, roughness: 0.7 });

    const chassis = new THREE.Mesh(new RoundedBoxGeometry(13.5, 0.95, 7.5, 6, 0.3), body);
    chassis.position.set(0, -0.6, -0.55);
    const well = new THREE.Mesh(new RoundedBoxGeometry(12.8, 0.1, 5.25, 3, 0.05), deck);
    well.position.set(0, -0.12, 0.35);
    this.group.add(chassis, well);

    this.buildKeys(anisotropy);

    // Screen strip along the back edge
    this.display = canvasTexture(1536, 176);
    this.display.texture.anisotropy = anisotropy;
    const frame = new THREE.Mesh(new RoundedBoxGeometry(10.4, 0.34, 1.32, 4, 0.12), deck);
    // Glossy glass that gives off its own light, so the room reflects over the text
    const glass = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 1.146),
      new THREE.MeshStandardMaterial({
        color: '#000000',
        roughness: 0.1,
        metalness: 0,
        emissive: '#ffffff',
        emissiveMap: this.display.texture,
        toneMapped: false,
      }),
    );
    this.panel = this.drawPanel();
    glass.rotation.x = -Math.PI / 2;
    glass.position.y = 0.175;
    const screen = new THREE.Group();
    screen.add(frame, glass);
    // Propped up to face the viewer, so text on it is not stretched or slanted
    screen.position.set(-1.06, 0.27, -3.05);
    screen.scale.setScalar(0.94);
    screen.rotation.x = 0.5;
    this.group.add(screen);

    // Dial, turned by page scroll
    const dial = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.66, 0.7, 48),
      new THREE.MeshStandardMaterial({ color: '#5b6068', metalness: 0.9, roughness: 0.28 }),
    );
    const mark = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.03, 0.42),
      new THREE.MeshBasicMaterial({ color: SNOW, toneMapped: false }),
    );
    mark.position.set(0, 0.36, -0.3);
    this.knob.add(dial, mark);
    this.knob.position.set(5.3, 0.15, -3.25);
    this.group.add(this.knob);

    // Soft glow on the surface underneath
    const glow = canvasTexture(256, 256);
    const g = glow.ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, 'rgba(205,216,232,.5)');
    g.addColorStop(0.45, 'rgba(190,203,222,.15)');
    g.addColorStop(1, 'rgba(190,203,222,0)');
    glow.ctx.fillStyle = g;
    glow.ctx.fillRect(0, 0, 256, 256);
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(25, 17),
      new THREE.MeshBasicMaterial({ map: glow.texture, transparent: true, depthWrite: false, opacity: 0.5, toneMapped: false }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -1.3, 0);
    this.group.add(floor);

    if (calm) {
      this.intro = [];
      this.text = OWNER;
    }
    this.drawDisplay();
  }

  /** Keys of one width are drawn together, and so are all the letters, which keeps every frame cheap. */
  private buildKeys(anisotropy: number) {
    const defs = ROWS.flat();
    const labelled = defs.filter((d) => d.label).length;
    const atlas = canvasTexture(LETTER_CELL * LETTER_GRID, LETTER_CELL * LETTER_GRID);
    atlas.texture.anisotropy = anisotropy;
    const { ctx } = atlas;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const cells = new Float32Array(labelled * 2);
    const plane = new THREE.PlaneGeometry(0.6, 0.6).rotateX(-Math.PI / 2).translate(0, 0.364, 0);
    plane.setAttribute('cell', new THREE.InstancedBufferAttribute(cells, 2));
    this.letters = new THREE.InstancedMesh(
      plane,
      cellPerLetter(new THREE.MeshBasicMaterial({ map: atlas.texture, transparent: true, depthWrite: false })),
      labelled,
    );
    this.letters.frustumCulled = false;

    const material = glowPerKey(new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.05 }));
    const groups = new Map<number, THREE.InstancedMesh>();
    for (const { w } of defs) {
      if (groups.has(w)) continue;
      const count = defs.filter((d) => d.w === w).length;
      const geometry = capGeometry(w);
      geometry.setAttribute('glow', new THREE.InstancedBufferAttribute(new Float32Array(count * 3), 3));
      const caps = new THREE.InstancedMesh(geometry, material, count);
      caps.frustumCulled = false;
      caps.count = 0; // grows as the keys are added below
      groups.set(w, caps);
      this.group.add(caps);
    }
    this.group.add(this.letters);

    const color = new THREE.Color();
    let letter = 0;
    ROWS.forEach((row, r) => {
      let left = -ROW_WIDTH / 2;
      const z = -1.65 + r;
      for (const def of row) {
        const x = left + def.w / 2;
        left += def.w;
        const isName = NAME.has(def.id);
        const isEnter = def.id === 'enter';
        const caps = groups.get(def.w)!;
        const index = caps.count++;
        caps.setColorAt(index, color.set(isName ? SILVER : isEnter ? '#8d939c' : def.label.length > 1 ? '#181a1d' : '#282b30'));

        if (def.label) {
          const col = letter % LETTER_GRID;
          const line = Math.floor(letter / LETTER_GRID);
          cells.set([col, LETTER_GRID - 1 - line], letter * 2);
          ctx.fillStyle = isName || isEnter ? INK : SNOW;
          ctx.font = `500 ${def.label.length > 1 ? 48 : 70}px ${this.font}`;
          // Key tops are seen at an angle, which flattens them, so letters are drawn narrower
          ctx.save();
          ctx.translate((col + 0.5) * LETTER_CELL, (line + 0.53) * LETTER_CELL);
          ctx.scale(0.76, 1);
          ctx.fillText(def.label, 0, 0);
          ctx.restore();
        }
        const key: Key = {
          id: def.id, x, z, w: def.w, caps, index,
          letter: def.label ? letter++ : -1,
          tint: new THREE.Color(SILVER),
          tinted: false,
          glow: 0,
          scale: this.calm ? 1 : 0.001,
          y: this.calm ? 0 : 3.2,
          v: 0,
          held: 0,
          delay: this.calm ? 0 : 0.15 + Math.hypot(x + 6, z) * 0.055,
        };
        this.keys.push(key);
        this.byId.set(def.id, key);
        this.place(key);
      }
    });
  }

  /** Copies a key's position and glow to the graphics card. */
  private place(k: Key) {
    this.matrix.makeScale(k.scale, k.scale, k.scale).setPosition(k.x, Math.max(k.y, -0.36), k.z);
    k.caps.setMatrixAt(k.index, this.matrix);
    k.caps.instanceMatrix.needsUpdate = true;
    if (k.letter >= 0) {
      this.letters.setMatrixAt(k.letter, this.matrix);
      this.letters.instanceMatrix.needsUpdate = true;
    }
    const strength = k.glow * 0.4;
    const glow = k.caps.geometry.attributes.glow;
    glow.setXYZ(k.index, k.tint.r * strength, k.tint.g * strength, k.tint.b * strength);
    glow.needsUpdate = true;
  }

  /** Position of the pointer over the keys in keyboard units, or null when it leaves. */
  setHover(point: { x: number; z: number } | null) {
    this.hover = point;
    if (point) this.lastAction = this.time;
  }

  keyAt(x: number, z: number) {
    return this.keys.find((k) => Math.abs(k.x - x) <= k.w / 2 && Math.abs(k.z - z) <= 0.5)?.id;
  }

  /** Returns true if the keyboard has that key. */
  type(id: string, byUser: boolean, char = id) {
    const key = this.byId.get(id);
    if (!key) return false;
    key.held = 0.13;
    this.waves.push({ x: key.x, z: key.z, start: this.time });
    this.lastAction = this.time;
    if (byUser) {
      this.intro = [];
      this.restAt = this.time + 9;
      this.idleSince = Infinity;
      if (!this.userTyped) {
        this.userTyped = true;
        this.text = '';
      }
    }
    if (id === 'backspace') this.text = this.text.slice(0, -1);
    else if (id === 'escape' || id === 'enter') this.text = '';
    else if (id.length === 1 && this.text.length < MAX_TEXT) this.text += this.text ? char : char.toUpperCase();
    return true;
  }

  /** What the visitor has typed so far. */
  get typed() {
    return this.userTyped ? this.text : '';
  }

  /** Shows a short message, which the next key press replaces. */
  say(message: string, seconds = 2.5) {
    this.userTyped = false;
    this.text = message;
    this.restAt = this.time + seconds;
    this.idleSince = Infinity;
  }

  /** A happy wave from left to right. */
  cheer() {
    for (let i = 0; i < 6; i++) this.waves.push({ x: -6 + i * 2.4, z: 0, start: this.time + i * 0.14 });
  }

  /** The keys get the shakes. */
  goWild(seconds: number) {
    this.wildUntil = this.time + seconds;
  }

  /** Every colour runs through the keys. */
  party(seconds: number) {
    this.partyUntil = this.time + seconds;
  }

  get playing() {
    return this.game !== null;
  }

  /** A short game: hit the glowing key, then the next one, until the time is up. */
  startGame() {
    this.say('Hit the blue keys', Infinity);
    this.waves = [];
    const start = this.time + 2;
    this.game = { start, end: start + GAME_TIME, score: 0, target: '' };
  }

  hit(id: string) {
    const key = this.byId.get(id);
    const { game } = this;
    if (!key || !game) return;
    this.lastAction = this.time;
    key.held = 0.13;
    if (id === 'escape') {
      this.game = null;
      this.say('Game stopped');
    } else if (id === game.target) {
      game.score++;
      this.nextTarget(game);
    }
  }

  private nextTarget(game: Game) {
    // The four silver keys are always bright, so they are left out
    const options = this.keys.filter((k) => /^[a-z]$/.test(k.id) && !NAME.has(k.id) && k.id !== game.target);
    const key = options[Math.floor(Math.random() * options.length)];
    key.tint.set(TARGET);
    key.tinted = true;
    game.target = key.id;
  }

  private updateGame(game: Game) {
    const t = this.time;
    this.lastAction = t;
    if (t < game.start) return;
    const hits = `${game.score} ${game.score === 1 ? 'hit' : 'hits'}`;
    if (t >= game.end) {
      this.game = null;
      this.say(`Time! You got ${hits}`, 7);
      this.cheer();
      return;
    }
    if (!game.target) this.nextTarget(game);
    this.text = `${Math.ceil(game.end - t)}s left, ${hits}`;
  }

  /** Moves everything on by `delta` seconds. Returns true if that changed the picture. */
  update(delta: number, scroll: number) {
    let changed = false;
    const dt = Math.min(delta, 0.12);
    const steps = Math.ceil(dt / 0.012); // keeps the springs stable at any frame rate
    this.time += dt;
    const t = this.time;

    // Types the name once the keys have landed
    if (this.intro.length && t > 1.9 + (5 - this.intro.length) * 0.17) {
      this.type(this.intro.shift()!, false);
      if (!this.intro.length) this.restAt = t;
    }
    // Back to the name after a quiet spell, taking turns with hints about what to type
    if (t >= this.restAt) {
      this.userTyped = false;
      this.restAt = Infinity;
      this.idleSince = t;
      this.text = OWNER;
    }
    if (!this.calm && t >= this.idleSince) {
      const turn = (t - this.idleSince) / (NAME_TIME + HINT_TIME);
      const hinting = (turn % 1) * (NAME_TIME + HINT_TIME) > NAME_TIME;
      this.text = hinting ? HINTS[Math.floor(turn) % HINTS.length] : OWNER;
    }
    if (this.game) this.updateGame(this.game);
    // Both effects fade out over their last half second
    const wild = this.calm ? 0 : THREE.MathUtils.clamp((this.wildUntil - t) * 2, 0, 1);
    const party = THREE.MathUtils.clamp((this.partyUntil - t) * 2, 0, 1);
    if (wild || this.group.position.x) {
      this.group.position.x = wild * Math.sin(t * 47) * 0.025;
      changed = true;
    }
    // A slow ripple while nobody is touching it
    if (!this.calm && !this.hover && t > 3 && t - this.lastAction > 5) {
      const k = this.keys[Math.floor(Math.random() * this.keys.length)];
      this.waves.push({ x: k.x, z: k.z, start: t });
      this.lastAction = t;
    }
    if (this.waves.length) this.waves = this.waves.filter((w) => t - w.start < 1.8);

    for (const k of this.keys) {
      if (t < k.delay) continue;
      let press = 0;
      let glow = 0;
      if (k.held > 0) {
        k.held -= dt;
        press = 1;
        glow = 1.3;
      }
      if (!this.calm) {
        if (this.hover && !this.game) {
          const dx = Math.max(0, Math.abs(k.x - this.hover.x) - (k.w - 1) / 2);
          const near = Math.max(0, 1 - Math.hypot(dx, k.z - this.hover.z) / 2);
          press = Math.max(press, near * near * 0.8);
          glow = Math.max(glow, near * near * 0.75);
        }
        for (const w of this.waves) {
          const d = Math.hypot(k.x - w.x, k.z - w.z);
          const a = (t - w.start) * 10 - d;
          if (a > 0 && a < 2.4) {
            const s = Math.sin((a / 2.4) * Math.PI) * Math.exp(-d * 0.16);
            press = Math.max(press, s * 0.6);
            glow = Math.max(glow, s * 0.7);
          }
        }
      }
      if (wild) {
        press = Math.max(press, wild * (0.5 + 0.5 * Math.sin(t * 29 + k.x * 5.3 + k.z * 9.1)));
        glow = Math.max(glow, press * 0.4);
      }
      const isTarget = this.game?.target === k.id;
      if (party) {
        const hue = k.x * 0.045 + k.z * 0.07 - (this.calm ? 0 : t * 0.3);
        k.tint.setHSL(THREE.MathUtils.euclideanModulo(hue, 1), 0.9, 0.5);
        k.tinted = true;
        glow = Math.max(glow, party * 1.15);
        changed = true;
      } else if (isTarget) glow = 1.4;
      else if (k.tinted && k.glow < 0.03) {
        k.tint.set(SILVER);
        k.tinted = false;
      }
      // Damped spring
      const target = isTarget && !press ? 0.14 : -press * 0.32;
      if (Math.abs(target - k.y) + Math.abs(k.v) + Math.abs(glow - k.glow) < 0.002 && k.scale === 1) continue;
      changed = true;
      for (let i = 0; i < steps; i++) {
        k.v += ((target - k.y) * 420 - k.v * 27) * (dt / steps);
        k.y += k.v * (dt / steps);
      }
      k.scale = Math.min(1, k.scale + dt * 4.5);
      k.glow += (glow - k.glow) * (1 - Math.exp(-(glow > k.glow ? 30 : 6) * dt));
      this.place(k);
    }

    const turn = -scroll * 0.006;
    if (turn !== this.knob.rotation.y) {
      this.knob.rotation.y = turn;
      changed = true;
    }
    return this.drawDisplay() || changed;
  }

  /** The unlit parts of the screen: a softly backlit panel set into its frame. */
  private drawPanel() {
    const { width, height } = this.display.ctx.canvas;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, width, height);
    ctx.beginPath();
    ctx.roundRect(10, 10, width - 20, height - 20, 26);
    ctx.clip();
    const light = ctx.createLinearGradient(0, 0, 0, height);
    light.addColorStop(0, '#0f1216');
    light.addColorStop(1, '#1f242b');
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, width, height);
    // The frame's shadow falls on the edges of the panel
    ctx.shadowColor = '#000';
    ctx.shadowBlur = 30;
    ctx.lineWidth = 12;
    ctx.strokeStyle = '#000';
    ctx.beginPath();
    ctx.roundRect(5, 5, width - 10, height - 10, 30);
    ctx.stroke();
    return canvas;
  }

  /** Returns true if the screen had to be drawn again. */
  private drawDisplay() {
    const t = this.time;
    const { text } = this;
    if (text !== this.shown) {
      // Letters already there stay lit, and new ones light up from left to right (the game score just changes)
      let same = 0;
      while (same < text.length && text[same] === this.shown[same]) same++;
      this.born.length = same;
      for (let i = same; i < text.length; i++) this.born.push(this.calm || this.game?.target ? -1 : t + (i - same) * 0.022);
      this.shown = text;
      this.caretAt = t;
    }

    const { ctx, texture } = this.display;
    const { width, height } = ctx.canvas;
    const pad = 64;
    // One comfortable size, only made smaller when a long line would not fit
    let size = 72;
    const setFont = () => {
      ctx.font = `450 ${size}px ${this.font}`;
      ctx.letterSpacing = `${size * 0.005}px`;
    };
    setFont();
    const space = width - pad * 2 - 16;
    const full = ctx.measureText(text).width;
    if (full > space) {
      size *= space / full;
      setFont();
    }

    // The caret glides behind the last lit letter, and stays on while somebody is typing
    let lit = 0;
    while (lit < text.length && t >= this.born[lit]) lit++;
    const target = ctx.measureText(text.slice(0, lit)).width;
    this.caretX = this.calm || Math.abs(target - this.caretX) < 0.5 ? target : this.caretX + (target - this.caretX) * 0.4;
    const beat = Math.max(0, t - this.caretAt - 0.5) * Math.PI * 1.8;
    const caret = this.calm ? 1 : Math.round(Math.min(1, Math.max(0, 0.5 + Math.cos(beat) * 1.6)) * 6) / 6;
    const settled = !text || t >= this.born[text.length - 1] + LETTER_TIME;
    const state = `${text}|${caret}|${Math.round(this.caretX)}`;
    if (settled && state === this.drawn) return false;
    this.drawn = settled ? state : '';

    ctx.shadowBlur = 0;
    ctx.globalAlpha = 1;
    ctx.drawImage(this.panel, 0, 0);
    ctx.fillStyle = '#e4eaf2';
    // The light of the letters spreads a little into the glass
    ctx.shadowColor = 'rgba(178, 202, 238, 0.4)';
    ctx.shadowBlur = 20;
    ctx.textBaseline = 'alphabetic';
    // Capitals are 0.727 of the font size in Inter, so this centres them vertically
    const base = (height + size * 0.727) / 2;
    let done = 0;
    while (done < text.length && t >= this.born[done] + LETTER_TIME) done++;
    if (done) ctx.fillText(text.slice(0, done), pad, base);
    for (let i = done; i < lit; i++) {
      const p = Math.min(1, (t - this.born[i]) / LETTER_TIME);
      const x = ctx.measureText(text.slice(0, i + 1)).width - ctx.measureText(text[i]).width;
      ctx.globalAlpha = p;
      ctx.fillText(text[i], pad + x, base + (1 - p) * (1 - p) * 10);
    }
    if (caret) {
      ctx.globalAlpha = caret * 0.85;
      ctx.beginPath();
      ctx.roundRect(pad + this.caretX + 7, (height - size * 1.06) / 2, 4, size * 1.06, 2);
      ctx.fill();
    }
    texture.needsUpdate = true;
    return true;
  }

  dispose() {
    this.group.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      if (o instanceof THREE.InstancedMesh) o.dispose();
      const m = o.material as THREE.MeshStandardMaterial;
      m.map?.dispose();
      m.emissiveMap?.dispose();
      m.dispose();
    });
  }
}
