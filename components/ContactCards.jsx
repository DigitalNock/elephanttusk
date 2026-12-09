'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { FaPhoneVolume, FaEnvelopeOpenText, FaLocationDot, FaWhatsapp } from 'react-icons/fa6';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { SITE } from '@/lib/site';

const BRASS = 0xd2a465;
const CREAM = 0xf3e6d3;
const BG = 0x241912;

/* ---------- 3D background: a slowly turning wireframe city of buildings ---------- */
function useCityScene(holderRef) {
  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    } catch {
      return; // no WebGL: the gradient background still shows
    }
    const small = window.matchMedia('(max-width: 776px)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    holder.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(BG, 14, 34);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

    // build every building's edges into one geometry (one draw call)
    const G = small ? 9 : 13; // grid size
    const GAP = 1.6;
    let seed = 7;
    const rand = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const box = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
    const unit = box.attributes.position.array;
    const pos = [];
    const tops = [];
    const m = new THREE.Matrix4();
    const v = new THREE.Vector3();
    for (let i = 0; i < G; i++) {
      for (let j = 0; j < G; j++) {
        if (rand() < 0.18) continue; // empty plots
        const d = Math.hypot(i - (G - 1) / 2, j - (G - 1) / 2);
        const h = 0.6 + rand() * 2.4 + Math.max(0, 4 - d) * 0.9; // taller towards the centre
        const w = 0.7 + rand() * 0.45;
        const x = (i - (G - 1) / 2) * GAP;
        const z = (j - (G - 1) / 2) * GAP;
        m.makeScale(w, h, w).setPosition(x, h / 2, z);
        for (let k = 0; k < unit.length; k += 3) {
          v.set(unit[k], unit[k + 1], unit[k + 2]).applyMatrix4(m);
          pos.push(v.x, v.y, v.z);
        }
        tops.push(x, h + 0.02, z);
      }
    }
    const cityGeo = new THREE.BufferGeometry();
    cityGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const cityMat = new THREE.LineBasicMaterial({ color: BRASS, transparent: true, opacity: small ? 0.75 : 0.55, fog: true });
    const city = new THREE.LineSegments(cityGeo, cityMat);

    // little lights on the rooftops
    const topGeo = new THREE.BufferGeometry();
    topGeo.setAttribute('position', new THREE.Float32BufferAttribute(tops, 3));
    const topMat = new THREE.PointsMaterial({ color: CREAM, size: 0.09, transparent: true, opacity: 0.9, fog: true });
    const lights = new THREE.Points(topGeo, topMat);

    // ground grid
    const grid = new THREE.GridHelper(G * GAP + 6, (G + 4) * 2, BRASS, BRASS);
    grid.material.transparent = true;
    grid.material.opacity = 0.12;

    const world = new THREE.Group();
    world.add(city, lights, grid);
    scene.add(world);

    const resize = () => {
      const w = holder.clientWidth || 1;
      const h = holder.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // pull back on narrow screens so the city still fills the frame
      const dist = camera.aspect < 0.8 ? 26 : camera.aspect < 1.3 ? 22 : 19;
      camera.position.set(0, dist * 0.55, dist);
      camera.lookAt(0, 1.5, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(holder);

    // gentle parallax with the mouse
    const target = { x: 0, y: 0 };
    const onMove = (e) => {
      const b = holder.getBoundingClientRect();
      target.x = ((e.clientX - b.left) / b.width - 0.5) * 0.25;
      target.y = ((e.clientY - b.top) / b.height - 0.5) * 0.12;
    };
    holder.parentElement?.addEventListener('pointermove', onMove);

    const still = prefersReducedMotion();
    let raf = 0;
    let visible = false;
    let grow = still ? 1 : 0; // buildings rise in once
    const clock = new THREE.Clock();
    const tick = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      grow = Math.min(1, grow + dt * 0.6);
      const e = 1 - Math.pow(1 - grow, 3);
      city.scale.y = lights.scale.y = 0.05 + e * 0.95;
      world.rotation.y += dt * 0.06;
      world.rotation.x += (target.y - world.rotation.x) * 0.04;
      world.position.x += (target.x * 6 - world.position.x) * 0.04;
      topMat.opacity = 0.6 + Math.sin(clock.elapsedTime * 2) * 0.3;
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([en]) => {
      if (still) return renderer.render(scene, camera);
      visible = en.isIntersecting;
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
      holder.parentElement?.removeEventListener('pointermove', onMove);
      box.dispose();
      cityGeo.dispose();
      cityMat.dispose();
      topGeo.dispose();
      topMat.dispose();
      grid.geometry.dispose();
      grid.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [holderRef]);
}

/* ---------- the three boxes (edit labels here; details come from lib/site.js) ---------- */
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`;
const CARDS = [
  {
    key: 'call',
    title: 'Call Us',
    Icon: FaPhoneVolume,
    lines: [{ text: SITE.phone, href: `tel:${SITE.phoneRaw}`, big: true }],
    extra: { text: 'Chat on WhatsApp', href: `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappText)}`, Icon: FaWhatsapp, external: true },
  },
  {
    key: 'mail',
    title: 'Mail Us',
    Icon: FaEnvelopeOpenText,
    lines: [{ text: SITE.email, href: `mailto:${SITE.email}`, big: true }],
    extra: { text: 'We reply within one working day', muted: true },
  },
  {
    key: 'visit',
    title: 'Visit Us',
    Icon: FaLocationDot,
    lines: [{ text: SITE.address }],
    extra: { text: 'Get directions', href: directions, external: true },
  },
];

function Card({ c }) {
  const ref = useRef(null);
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-6px)`;
  };
  const onLeave = () => ref.current && (ref.current.style.transform = '');
  const { Icon } = c;

  return (
    <article
      ref={ref}
      data-cc-card
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-labelledby={`cc-${c.key}`}
      className="group relative flex h-full flex-col items-center rounded-2xl border border-[#d2a465]/30 bg-[#1c140f]/55 px-6 pb-9 pt-10 text-center shadow-[0_40px_80px_-40px_rgba(0,0,0,.8)] backdrop-blur-md transition-[transform,border-color,background-color] duration-300 ease-out hover:border-[#d2a465]/70 hover:bg-[#1c140f]/70 md:px-8"
    >
      {/* icon with a soft pulsing ring */}
      <span className="relative mb-6 flex h-[72px] w-[72px] items-center justify-center">
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#d2a465]/20 [animation-duration:2.6s] motion-reduce:hidden" />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#d2a465] to-[#94622b] text-[1.7rem] text-white shadow-[0_0_0_7px_rgba(210,164,101,.15),0_12px_30px_rgba(0,0,0,.5)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
          <Icon aria-hidden="true" />
        </span>
      </span>

      <h3 id={`cc-${c.key}`} className="font-display text-[clamp(1.5rem,2.2vw,1.9rem)] text-white">{c.title}</h3>
      <span aria-hidden="true" className="mx-auto mb-4 mt-3 block h-px w-10 bg-[#d2a465]" />

      {c.lines.map((l) =>
        l.href ? (
          <a
            key={l.text}
            href={l.href}
            className={`break-words text-white transition-colors hover:text-[#d2a465] ${l.big ? 'text-[clamp(1.05rem,1.6vw,1.25rem)] font-medium' : ''}`}
          >
            {l.text}
          </a>
        ) : (
          <address key={l.text} className="mx-auto max-w-[20rem] not-italic leading-relaxed text-[#e6dccd]">
            {l.text}
          </address>
        )
      )}

      {c.extra &&
        (c.extra.href ? (
          <a
            href={c.extra.href}
            {...(c.extra.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="mt-auto inline-flex items-center gap-2 pt-5 text-[.78rem] font-medium uppercase tracking-[.18em] text-[#d2a465] transition-colors hover:text-white"
          >
            {c.extra.Icon && <c.extra.Icon aria-hidden="true" className="text-base" />}
            {c.extra.text} <span aria-hidden="true">&rarr;</span>
          </a>
        ) : (
          <p className="mt-auto pt-5 text-[.85rem] text-[#bfb2a0]">{c.extra.text}</p>
        ))}
    </article>
  );
}

/** Contact details: three boxes (call, mail, visit) over a 3D wireframe city. Full width. */
export default function ContactCards() {
  const ref = useRef(null);
  const holderRef = useRef(null);
  useCityScene(holderRef);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-cc-head] > *', { opacity: 0, y: 30, stagger: 0.1, duration: 1, ease: 'power3.out', delay: 0.2 });
      gsap.from('[data-cc-card]', {
        opacity: 0, y: 60, stagger: 0.14, duration: 1.1, ease: 'power3.out', delay: 0.35, clearProps: 'transform',
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="cc-title"
      className="relative w-full overflow-hidden bg-[radial-gradient(ellipse_at_top,#3e2b20_0%,#241912_60%,#1a120d_100%)] px-[5vw] py-[12vh]"
    >
      {/* 3D city */}
      <div ref={holderRef} className="pointer-events-none absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" />
      {/* keeps the text readable over the city */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(36,25,18,.55)_0%,rgba(36,25,18,.15)_45%,rgba(36,25,18,.75)_100%)]" />

      <div className="relative mx-auto w-full max-w-[1300px]">
        <div data-cc-head className="mx-auto mb-12 max-w-[40rem] text-center">
          <p className="mb-4 text-[.74rem] font-medium uppercase tracking-[.3em] text-[#d2a465]">Get in touch</p>
          <h2 id="cc-title" className="font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] text-white">
            We&rsquo;re here to help
          </h2>
          <p className="mx-auto mt-4 max-w-[32rem] text-[#d9cbb6]">
            Call, write or drop by the studio. Tell us about your space and we&rsquo;ll take it from there.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CARDS.map((c) => (
            <Card key={c.key} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}