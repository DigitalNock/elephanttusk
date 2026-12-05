'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/gsap';

/* Real elephant cut out of video footage (157 transparent WebP frames in
   /public/elephant). Frames play on a canvas at the footage's natural pace,
   back and forth so the loop has no jump. Playback pauses off-screen. */

const FRAMES = 157;
const FPS = 12.5;
const src = (i) => `/elephant/${String(i).padStart(3, '0')}.webp`;

const RealElephant = forwardRef(function RealElephant(_, ref) {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  useImperativeHandle(ref, () => boxRef.current);

  useEffect(() => {
    const box = boxRef.current;
    const cv = canvasRef.current;
    const ctx = cv.getContext('2d');
    const imgs = new Array(FRAMES);
    let loaded = 0;
    let raf;
    let visible = false;
    let disposed = false;
    let start = performance.now();
    let last = -1;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(box.clientWidth * dpr);
      cv.height = Math.round(box.clientHeight * dpr);
      last = -1;
    };
    size();
    window.addEventListener('resize', size);

    const ok = (im) => im && im.complete && im.naturalWidth > 0;
    const draw = (want) => {
      // use the wanted frame, or the nearest one that has loaded so far
      let i = want;
      for (let d = 0; d < FRAMES && !ok(imgs[i]); d++) i = (want - d + FRAMES) % FRAMES;
      const im = imgs[i];
      if (!ok(im) || i === last) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.drawImage(im, 0, 0, cv.width, cv.height);
      last = i;
    };

    // first frame straight away, the rest once the page has settled
    const load = (i) =>
      new Promise((res) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => {
          loaded++;
          res();
        };
        im.onerror = () => {
          if (i === 0)
            console.warn(`[RealElephant] could not load ${src(0)} - check that the "public/elephant" folder is in your project root.`);
          res();
        };
        im.src = src(i);
        imgs[i] = im;
      });
    const loadRest = async () => {
      if (!disposed) draw(0);
      for (let i = 1; i < FRAMES && !disposed; i += 8) {
        await Promise.all(Array.from({ length: Math.min(8, FRAMES - i) }, (_, k) => load(i + k)));
      }
    };
    load(0).then(loadRest);

    const reduce = prefersReducedMotion();
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!visible || loaded < 2) return;
      const f = Math.floor(((now - start) / 1000) * FPS) % (FRAMES * 2 - 2);
      draw(f < FRAMES ? f : FRAMES * 2 - 2 - f); // ping-pong
    };
    if (!reduce) raf = requestAnimationFrame(tick);

    const io = new IntersectionObserver((e) => {
      visible = e[0].isIntersecting;
    });
    io.observe(box);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      io.disconnect();
    };
  }, []);

  return (
    <div className="rele" ref={boxRef} aria-hidden="true">
      <span className="rele-shadow" />
      <canvas ref={canvasRef} />
    </div>
  );
});

export default RealElephant;
