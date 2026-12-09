'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

const CARDS = [
  { title: 'Interiors', href: ROUTES.interiorWork, text: 'Complete design and fit-out for homes, offices and retail spaces.', tags: ['Residential', 'Commercial'], pic: { backgroundImage: "url('/images/what-we-build/interiors.webp')", backgroundSize: 'cover', backgroundPosition: '50% 60%' } },

  { title: 'Marble, Granite & Tiles', href: ROUTES.marble, text: 'Premium stone and tile supplied and installed by our own fitters.', tags: ['Marble', 'Granite', 'Tiles', 'With installation'], pic: { backgroundImage: "url('/images/what-we-build/marble-granite-and-tiles.webp')", backgroundSize: '300%', backgroundPosition: '50% 12%' } },

  { title: 'Furniture', href: ROUTES.furniture, text: 'Made-to-measure pieces built for how each space is used.', tags: ['Residential', 'Commercial'], pic: { backgroundImage: "url('/images/what-we-build/furniture.webp')", backgroundSize: '230%', backgroundPosition: '12% 88%' } },

  { title: 'Paint & Glass Partitions', href: ROUTES.paintGlass, text: 'Paint supplied and applied cleanly, plus glass partitions that open up a room.', tags: ['Paint supply & apply', 'Glass partition work'], pic: { backgroundImage: "url('/images/what-we-build/paint-and-glass-partitions.webp')", backgroundSize: '210%', backgroundPosition: '88% 28%' } },
];

const COLORS = [0xa37036, 0xd2a465, 0x1c1a17, 0xd8c3a5];

/* "What we build": horizontal card track on desktop (1200px+), card grid on tablet/mobile, with a Three.js
   wireframe form behind it that turns and changes colour with scroll. */
export default function Services() {
  const wrapRef = useRef(null);
  const secRef = useRef(null);
  const trackRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const sec = secRef.current;
    const tr = trackRef.current;
    const wrap = wrapRef.current;
    let sp = 0;

    // --- three.js scene
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) {
      canvas.style.display = 'none';
    }
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    cam.position.z = 9;
    const geo = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.6, 1),
      new THREE.MeshBasicMaterial({ color: 0xa37036, wireframe: true, transparent: true, opacity: 0.22 })
    );
    scene.add(geo);

    const size = () => {
      if (!renderer) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.position.z = w < 777 ? 13 : 9;
      cam.updateProjectionMatrix();
    };
    if (renderer) renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    size();
    window.addEventListener('resize', size);

    let visible = true;
    const io = new IntersectionObserver((e) => (visible = e[0].isIntersecting), { threshold: 0 });
    io.observe(sec);

    let raf;
    const loop = () => {
      geo.rotation.y = sp * Math.PI * 2.5 + performance.now() * 0.0001;
      geo.rotation.x = sp * Math.PI;
      if (visible && renderer) renderer.render(scene, cam);
      raf = requestAnimationFrame(loop);
    };
    loop();

    // --- scroll behaviour
    const mm = gsap.matchMedia();
    mm.add('(min-width:1200px)', () => {
      const fit = () => {
        wrap.style.height = window.innerHeight + Math.max(0, tr.scrollWidth - window.innerWidth) + window.innerHeight * 0.3 + 'px';
      };
      fit();
      ScrollTrigger.addEventListener('refreshInit', fit);
      gsap.to(tr, {
        x: () => -(tr.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            sp = s.progress;
            geo.material.color.setHex(COLORS[Math.min(3, Math.floor(s.progress * 4))]);
          },
        },
      });
      return () => {
        ScrollTrigger.removeEventListener('refreshInit', fit);
        wrap.style.height = '';
      };
    });
    mm.add('(max-width:1199px)', () => {
      gsap.utils.toArray('.card', sec).forEach((c) =>
        gsap.from(c, { opacity: 0, y: 60, duration: 1, scrollTrigger: { trigger: c, start: 'top 88%' } })
      );
      ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onUpdate: (s) => (sp = s.progress) });
    });

    return () => {
      mm.revert();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      io.disconnect();
      geo.geometry.dispose();
      geo.material.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div id="svcw" ref={wrapRef}>
      <section id="svc" ref={secRef}>
        <canvas className="bg" id="sc" ref={canvasRef} />
        <div className="head">
          <h2>What we build</h2>
        </div>
        <div id="track" ref={trackRef}>
          {CARDS.map((c) => (
            <article className="card" key={c.title}>
              <div className="pic" style={c.pic} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <ul>
                {c.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <MoreLink href={c.href} className="mt">Know more</MoreLink>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
