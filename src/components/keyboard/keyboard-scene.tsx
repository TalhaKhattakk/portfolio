'use client';

import { Environment, Lightformer } from '@react-three/drei';
import { Canvas, type ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { findCommand, findEgg, NOT_FOUND } from '@/lib/keyboard-commands';
import { KeyboardModel } from './keyboard-model';

const FOV = 28;

function Keyboard({ calm, active }: { calm: boolean; active: boolean }) {
  const gl = useThree((s) => s.gl);
  const rig = useRef<THREE.Group>(null);
  const modelRef = useRef<KeyboardModel | null>(null);
  const [model, setModel] = useState<KeyboardModel | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const timer = useRef(0);

  /** Follows the page's own link, which keeps the smooth scrolling and page transitions. */
  const follow = (href: string, delay: number) => {
    timer.current = window.setTimeout(() => {
      const link = document.querySelector<HTMLAnchorElement>(`a[href="${href}"]`);
      if (link) link.click();
      else window.location.assign(href);
    }, delay);
  };

  const hatch = (m: KeyboardModel, egg: NonNullable<ReturnType<typeof findEgg>>) => {
    if (egg === 'play') return m.startGame();
    if (egg === 'coffee') {
      m.say('Too much coffee!', 4);
      return m.goWild(4);
    }
    if (egg === 'party') {
      m.say('Party time!', 6);
      return m.party(6);
    }
    m.cheer();
    if (egg === 'hello') return m.say('Hey, nice to meet you', 4);
    m.say("Great, let's talk", 4);
    follow('/#contact', 1400);
  };

  /** Presses a key. A finished command word opens its section or project after a short pause, or at once with Enter. */
  const press = (id: string, char?: string) => {
    const m = modelRef.current;
    if (!m) return;
    if (m.playing) return m.hit(id);
    const before = m.typed;
    if (!m.type(id, true, char)) return;
    clearTimeout(timer.current);
    const enter = id === 'enter';
    const word = enter ? before : m.typed;
    const command = findCommand(word);
    const egg = findEgg(word);
    if (!command && !egg) {
      if (enter && before.trim()) m.say(NOT_FOUND);
      return;
    }
    const open = () => {
      if (egg) return hatch(m, egg);
      if (!command) return;
      m.say(`Opening ${command.label}`);
      follow(command.href, 450);
    };
    if (enter) open();
    else timer.current = window.setTimeout(open, 600);
  };
  const pressRef = useRef(press);
  useEffect(() => {
    pressRef.current = press;
  });

  useEffect(() => {
    let built: KeyboardModel | null = null;
    let cancelled = false;
    const font = getComputedStyle(document.documentElement).getPropertyValue('--font-inter');
    document.fonts.load(`450 72px ${font}`).finally(() => {
      if (cancelled) return;
      built = new KeyboardModel(font, gl.capabilities.getMaxAnisotropy(), calm);
      modelRef.current = built;
      setModel(built);
    });
    return () => {
      cancelled = true;
      modelRef.current = null;
      built?.dispose();
    };
  }, [gl, calm]);

  useEffect(() => {
    if (!active) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.current = { x: (e.clientX / innerWidth) * 2 - 1, y: (e.clientY / innerHeight) * 2 - 1 };
    };
    const down = (e: KeyboardEvent) => {
      const m = modelRef.current;
      if (!m || e.ctrlKey || e.metaKey || e.altKey) return;
      const id = e.key.toLowerCase();
      // Leave form fields, the open menu, and Enter or Space on a focused link or button alone
      const focused = document.activeElement;
      if (focused?.closest('input, textarea, select, dialog[open]')) return;
      if (focused && focused !== document.body && (id === 'enter' || id === ' ')) return;
      // Space scrolls the page unless the visitor is in the middle of typing
      if (id === ' ') {
        if (!m.typed && !m.playing) return;
        e.preventDefault();
      }
      pressRef.current(id, e.key);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('keydown', down);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('keydown', down);
      clearTimeout(timer.current);
    };
  }, [active]);

  useFrame(({ camera, size }, delta) => {
    const group = rig.current;
    if (!group) return;
    const scroll = window.scrollY;
    modelRef.current?.update(delta, scroll);

    const cam = camera as THREE.PerspectiveCamera;
    const half = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const distance = Math.max(7.9 / (half * (size.width / size.height)), 4.5 / half);
    cam.position.set(0, distance * 0.72, distance * 0.7);
    cam.lookAt(0, 0, 0);

    const progress = calm ? 0 : Math.min(scroll / window.innerHeight, 1);
    const ease = calm ? 1 : 1 - Math.exp(-5 * Math.min(delta, 0.05));
    const yaw = calm ? 0 : pointer.current.x * 0.07;
    const pitch = (calm ? 0 : pointer.current.y * 0.06) + progress * 0.35;
    group.rotation.y += (yaw - group.rotation.y) * ease;
    group.rotation.x += (pitch - group.rotation.x) * ease;
  });

  const local = (e: ThreeEvent<PointerEvent>) => rig.current!.worldToLocal(e.point.clone());

  return (
    <group ref={rig}>
      {model && <primitive object={model.group} />}
      <mesh
        rotation-x={-Math.PI / 2}
        position={[0, 0.36, 0.35]}
        onPointerMove={(e) => modelRef.current?.setHover(e.pointerType === 'mouse' ? local(e) : null)}
        onPointerOut={() => modelRef.current?.setHover(null)}
        onPointerDown={(e) => {
          const p = local(e);
          const id = modelRef.current?.keyAt(p.x, p.z);
          if (id) press(id);
        }}
      >
        <planeGeometry args={[13, 5.4]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function KeyboardScene({ calm }: { calm: boolean }) {
  const holder = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    io.observe(holder.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={holder} className="h-full w-full" aria-hidden="true">
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 1.75]}
        camera={{ fov: FOV, near: 1, far: 120 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ touchAction: 'pan-y' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[0, 4, 12]} intensity={0.9} color="#f1f4f8" />
        <directionalLight position={[0, 9, 4]} intensity={2.1} color="#ffffff" />
        <directionalLight position={[8, 3, -7]} intensity={2.4} color="#dbe4f0" />
        <directionalLight position={[-8, 3, -7]} intensity={2.4} color="#dbe4f0" />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.2} position={[0, 6, -6]} scale={[14, 2, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={2} position={[-8, 2, -1]} rotation-y={Math.PI / 2} scale={[8, 1.5, 1]} color="#cfd9e6" />
          <Lightformer form="rect" intensity={2} position={[8, 2, -1]} rotation-y={-Math.PI / 2} scale={[8, 1.5, 1]} color="#cfd9e6" />
        </Environment>
        <Keyboard calm={calm} active={active} />
      </Canvas>
    </div>
  );
}
