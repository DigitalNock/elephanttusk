'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FaRegEye, FaBullseye, FaGem } from 'react-icons/fa6';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

/* ===== CONTENT: edit text here ===== */
const CARDS = [
  {
    key: 'vision',
    title: 'Our Vision',
    Icon: FaRegEye,
    text: 'To be Bengaluru’s most trusted name for complete construction and interiors, where every space is built to last and made to be lived in.',
  },
  {
    key: 'mission',
    title: 'Our Mission',
    Icon: FaBullseye,
    text: 'To design, supply and build every layer of a space with one in-house team, giving every client one plan, one budget and one point of contact, from the first sketch to the final coat.',
  },
  {
    key: 'values',
    title: 'Core Values',
    Icon: FaGem,
    values: ['Craft in every detail', 'Honest, written pricing', 'One team, full ownership', 'Respect for your time and space'],
  },
];

const BRASS = 0xd2a465;
const CREAM = 0xf3e6d3;

/**
 * Small Three.js scene: a glass box with brass edges, a smaller box spinning inside it
 * and floating dust. The 2D icon sits on top, in the centre.
 * Pauses when off screen, speeds up on hover, renders one still frame for reduced motion.
 */
function useBoxScene(holderRef, cardRef, seed) {
  useEffect(() => {
    const holder = holderRef.current;
    const card = cardRef.current;
    if (!holder) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the icon still shows on its own
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    holder.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-hidden', 'true');

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 6);

    const group = new THREE.Group();
    scene.add(group);

    // outer glass box
    const outerGeo = new THREE.BoxGeometry(1.9, 1.9, 1.9);
    const outerFaces = new THREE.Mesh(
      outerGeo,
      new THREE.MeshBasicMaterial({ color: BRASS, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false })
    );
    const outerEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(outerGeo),
      new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: 0.95 })
    );
    group.add(outerFaces, outerEdges);

    // inner box, turning the other way
    const innerGeo = new THREE.BoxGeometry(1.05, 1.05, 1.05);
    const inner = new THREE.LineSegments(
      new THREE.EdgesGeometry(innerGeo),
      new THREE.LineBasicMaterial({ color: CREAM, transparent: true, opacity: 0.55 })
    );
    scene.add(inner);

    // corner dots on the outer box
    const corners = new THREE.Points(
      outerGeo.clone().toNonIndexed(),
      new THREE.PointsMaterial({ color: CREAM, size: 0.08, transparent: true, opacity: 0.9 })
    );
    group.add(corners);

    // floating dust
    const N = 46;
    const pos = new Float32Array(N * 3);
    let r = seed * 9301 + 49297;
    const rand = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (rand() - 0.5) * 5;
      pos[i * 3 + 1] = (rand() - 0.5) * 4;
      pos[i * 3 + 2] = (rand() - 0.5) * 3;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: BRASS, size: 0.035, transparent: true, opacity: 0.6 }));
    scene.add(dust);

    group.rotation.set(0.5 + seed * 0.2, 0.6 + seed * 0.4, 0);
    inner.rotation.copy(group.rotation);

    const resize = () => {
      const w = holder.clientWidth || 1;
      const h = holder.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(holder);

    const still = prefersReducedMotion();
    let speed = 1;
    let target = 1;
    const onEnter = () => (target = 3.2);
    const onLeave = () => (target = 1);
    card?.addEventListener('pointerenter', onEnter);
    card?.addEventListener('pointerleave', onLeave);

    let raf = 0;
    let visible = false;
    const clock = new THREE.Clock();
    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      speed += (target - speed) * 0.06;
      const t = clock.elapsedTime;
      group.rotation.y += 0.35 * dt * speed;
      group.rotation.x += 0.18 * dt * speed;
      inner.rotation.y -= 0.6 * dt * speed;
      inner.rotation.z += 0.3 * dt * speed;
      group.position.y = Math.sin(t * 1.2 + seed) * 0.08;
      inner.position.y = group.position.y;
      dust.rotation.y += 0.05 * dt * speed;
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      if (still) return renderer.render(scene, camera);
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        clock.getDelta();
        raf = requestAnimationFrame(tick);
      }
    });
    io.observe(holder);
    renderer.render(scene, camera);

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      card?.removeEventListener('pointerenter', onEnter);
      card?.removeEventListener('pointerleave', onLeave);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      outerGeo.dispose();
      innerGeo.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [holderRef, cardRef, seed]);
}

function Card({ card, i }) {
  const cardRef = useRef(null);
  const holderRef = useRef(null);
  useBoxScene(holderRef, cardRef, i + 1);

  // 3D tilt following the pointer (mouse / trackpad only)
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) translateY(-6px)`;
  };
  const onLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = '';
  };

  const { Icon } = card;
  return (
    <article
      ref={cardRef}
      data-vm-card
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-labelledby={`vm-${card.key}`}
      className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-[#d2a465]/25 bg-gradient-to-b from-[#3e2b20] to-[#2b1e16] px-6 pb-9 pt-4 text-center shadow-[0_40px_80px_-40px_rgba(0,0,0,.7)] transition-[transform,border-color,box-shadow] duration-300 ease-out [transform-style:preserve-3d] hover:border-[#d2a465]/60 hover:shadow-[0_50px_90px_-40px_rgba(163,112,54,.55)] md:px-8"
    >
      {/* soft glow behind the box */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 h-44 w-44 -translate-x-1/2 rounded-full bg-[#d2a465]/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
      />

      {/* 3D box with the icon in the centre */}
      <div className="relative h-44 w-full max-w-[16rem] md:h-52">
        <div ref={holderRef} className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" />
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#a37036] text-2xl text-white shadow-[0_0_0_6px_rgba(210,164,101,.18),0_10px_30px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:scale-110">
          <Icon aria-hidden="true" />
        </span>
      </div>

      <h3 id={`vm-${card.key}`} className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2rem)] text-white">
        {card.title}
      </h3>
      <span aria-hidden="true" className="mx-auto mb-4 mt-3 block h-px w-12 bg-[#d2a465]" />

      {card.text && <p className="mx-auto max-w-[26rem] text-[.98rem] leading-relaxed text-[#d9cbb6]">{card.text}</p>}

      {card.values && (
        <ul className="mx-auto grid max-w-[26rem] list-none gap-2 p-0">
          {card.values.map((v) => (
            <li key={v} className="text-[.98rem] leading-relaxed text-[#d9cbb6]">
              <span aria-hidden="true" className="mr-2 text-[#d2a465]">◆</span>
              {v}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

/** Vision, Mission and Core Values: three centred cards, each with an animated 3D box. */
export default function VisionMission() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-vm-head] > *', {
        opacity: 0, y: 40, stagger: 0.1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      });
      gsap.from('[data-vm-card]', {
        opacity: 0, y: 70, rotateX: -12, stagger: 0.15, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: '[data-vm-grid]', start: 'top 80%' },
        clearProps: 'transform',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="vm-title"
      className="relative w-full overflow-hidden bg-[#34241b] px-[5vw] py-[12vh] text-center"
    >
      <div className="mx-auto w-full max-w-[1500px]">
        <div data-vm-head className="mx-auto mb-12 max-w-[44rem]">
          <p className="mb-4 text-[.74rem] font-medium uppercase tracking-[.3em] text-[#d2a465]">What drives us</p>
          <h2 id="vm-title" className="font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] text-white">
            Vision, mission &amp; values
          </h2>
        </div>

        <div
          data-vm-grid
          className="grid grid-cols-1 gap-6 [perspective:1200px] md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {CARDS.map((c, i) => (
            <div
              key={c.key}
              className={
                i === 2
                  ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[32rem] lg:col-span-1 lg:max-w-none'
                  : ''
              }
            >
              <Card card={c} i={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}