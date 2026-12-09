'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { gsap, prefersReducedMotion, tweenScrollTo } from '@/lib/gsap';
import { IMAGES } from '@/lib/site';
import { archNav } from '@/lib/navigation';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

const SERVICES = [
  {
    title: 'Residential Living',
    img: 'var(--s1)',
    text: 'Villas, apartments and independent homes, designed, built and finished by one team that answers for every detail.',
    tags: 'Design & build · Stone & tiles · Furniture',
    href: ROUTES.residential,
  },
  {
    title: 'Commercial Spaces',
    img: 'var(--s2)',
    text: 'Offices, showrooms and retail floors fitted out for your brand, your footfall and the way your team actually works.',
    tags: 'Glass partitions · Paint & finishes · Fit-out',
    href: ROUTES.commercial,
  },
  {
    title: 'Interior Craft',
    img: 'var(--s3)',
    text: 'Warm, considered rooms: timber, marble and granite, made-to-measure furniture and flawless paintwork.',
    tags: 'Marble & granite · Furniture · Paint supply & apply',
    href: ROUTES.interiors,
  },
];

const HID = 'polygon(0% 0%,0% 0%,0% 100%,0% 100%)';
const SHOW = 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)';
const pad = (n) => (n < 10 ? '0' : '') + n;

/* Dome opens, the intro scrolls away, then scrolling changes the service
   (letters flip in, image wipes across, text lines slide in). */
export default function ArchServices() {
  const wrapRef = useRef(null);
  const domeRef = useRef(null);
  const arcRef = useRef(null);
  const innerRef = useRef(null);
  const barRef = useRef(null);
  const curRef = useRef(null);
  const nextRef = useRef(null);
  const moreRef = useRef(null);
  const stepRef = useRef(() => {});
  const router = useRouter();

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const wrap = wrapRef.current;
    const dm = domeRef.current;
    const arc = arcRef.current;
    const inner = innerRef.current;
    // keep the elements themselves: React clears refs before this effect's cleanup runs,
    // and a last scroll update can still fire while you leave the page
    const bar = barRef.current;
    const curEl = curRef.current;
    const nextEl = nextRef.current;
    const D = { k: 0 };
    let disposed = false;

    const dome = () => {
      const k = D.k;
      const ry = 135 * k;
      const rx = 60 + 90 * k;
      dm.style.clipPath = `ellipse(${rx}% ${ry}% at 50% 100%)`;
      arc.style.transform = `translate3d(0,${window.innerHeight * (1 - ry / 100) + 22}px,0)`;
    };
    dome();

    const S = [...wrap.querySelectorAll('.sl')];
    const hs = S.map((s) => s.querySelector('.sh'));
    const iw = S.map((s) => s.querySelector('.iw'));
    const im = S.map((s) => s.querySelector('.in2'));
    const ps = S.map((s) => s.querySelector('.sp'));
    const cs = S.map((s) => s.querySelector('.sc'));
    const chars = [];
    const lns = [];
    let cur = -1;
    let busy = false;
    let want = 0;
    let z = 1;
    let started = false;
    const U1 = 1.1;
    const SEG = 1;
    const DD = U1 + SEG * S.length + 0.1;

    const ctx = gsap.context(() => {}, wrap);

    // wrap text into measured lines so each line can slide in
    function lines(el) {
      if (!el.dataset.t) el.dataset.t = el.textContent.trim();
      el.innerHTML = el.dataset.t.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
      const g = [];
      let top = null;
      el.querySelectorAll('.w').forEach((w) => {
        if (top === null || Math.abs(w.offsetTop - top) > 4) {
          g.push([]);
          top = w.offsetTop;
        }
        g[g.length - 1].push(w.textContent);
      });
      el.innerHTML = g.map((l) => `<span class="lm"><span class="ln">${l.join(' ')}</span></span>`).join('');
      return [...el.querySelectorAll('.ln')];
    }

    function build() {
      ctx.add(() => {
        hs.forEach((s, i) => {
          if (!chars[i]) {
            s.innerHTML = s.textContent
              .split(' ')
              .map(
                (w) =>
                  `<span style="display:inline-block;white-space:nowrap">${w
                    .split('')
                    .map((c) => `<span class="k">${c}</span>`)
                    .join('')}</span>`
              )
              .join(' ');
            chars[i] = [...s.querySelectorAll('.k')];
            gsap.set(chars[i], { rotateY: -90, yPercent: -50, opacity: 0, transformPerspective: 900 });
            gsap.set(iw[i], { clipPath: HID });
            gsap.set(im[i], { xPercent: -25, scale: 1.5 });
          }
          lns[i] = lines(ps[i]).concat(lines(cs[i]));
          gsap.set(lns[i], { yPercent: i === cur ? 0 : -110 });
        });
      });
    }

    const ready = document.fonts.ready.then(() => !disposed && build());

    function go(i) {
      if (busy || i === cur) return;
      busy = true;
      const prev = cur;
      ctx.add(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            busy = false;
            if (prev >= 0) gsap.set(iw[prev], { clipPath: HID });
            if (want !== cur) go(want);
          },
        });
        if (reduce) tl.timeScale(100);
        if (prev >= 0)
          tl.to(chars[prev], { rotateY: 90, opacity: 0, duration: 0.5, stagger: 0.02, ease: 'power2.in' }, 0)
            .to(lns[prev], { yPercent: 110, duration: 0.5, stagger: 0.04, ease: 'power2.in' }, 0);
        const at = 0.5;
        gsap.set(iw[i], { zIndex: ++z });
        tl.fromTo(iw[i], { clipPath: HID }, { clipPath: SHOW, duration: 1.1, ease: 'power3.inOut' }, at - 0.35)
          .fromTo(im[i], { xPercent: -25, scale: 1.5 }, { xPercent: 0, scale: 1, duration: 1.1, ease: 'power3.inOut' }, at - 0.35)
          .fromTo(chars[i], { rotateY: -90, yPercent: -50, opacity: 0 }, { rotateY: 0, yPercent: 0, opacity: 1, duration: 0.8, stagger: 0.035, ease: 'power3.out' }, at)
          .fromTo(lns[i], { yPercent: -110 }, { yPercent: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' }, at + 0.25);
      });
      cur = i;
      // one shared button: point it at the service now on screen
      if (moreRef.current) {
        moreRef.current.href = SERVICES[i].href;
        moreRef.current.querySelector('span').textContent = `Explore ${SERVICES[i].title}`;
        gsap.fromTo(moreRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.7, ease: 'power3.out' });
      }
      if (curEl) curEl.textContent = pad(i + 1);
      if (nextEl) nextEl.textContent = pad(((i + 1) % S.length) + 1);
    }

    const startSlider = () =>
      ready.then(() => {
        if (!started && !disposed) {
          started = true;
          go(0);
        }
      });

    const yFor = (i) =>
      wrap.getBoundingClientRect().top +
      window.scrollY +
      (wrap.offsetHeight - window.innerHeight) * ((U1 + i * SEG + SEG * 0.5) / DD);
    archNav.yFor = yFor;

    stepRef.current = (d) => {
      const i = (cur + d + S.length) % S.length;
      if (reduce) {
        want = i;
        go(i);
      } else tweenScrollTo(yFor(i));
    };

    let rz;
    const onResize = () => {
      clearTimeout(rz);
      rz = setTimeout(() => !busy && build(), 250);
    };
    window.addEventListener('resize', onResize);

    const cleanup = () => {
      disposed = true;
      clearTimeout(rz);
      window.removeEventListener('resize', onResize);
      if (archNav.yFor === yFor) archNav.yFor = null;
      ctx.revert();
    };

    if (reduce) {
      D.k = 1;
      dome();
      arc.style.display = 'none';
      inner.style.transform = `translateY(-${window.innerHeight * 0.6}px)`;
      startSlider();
      return cleanup;
    }

    ctx.add(() => {
      gsap.set('.intro>*', { opacity: 0, y: 24 });
      gsap.set('.intro i', { scaleY: 0 });
      gsap.fromTo(D, { k: 0 }, {
        k: 1, ease: 'none', onUpdate: dome,
        scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'top top', scrub: true },
      });
      const T = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (s) => {
            const p = s.progress * DD;
            if (p > 0.7) startSlider();
            const i = p < U1 ? 0 : Math.min(S.length - 1, Math.floor((p - U1) / SEG));
            want = i;
            if (started && !busy && cur !== i) go(i);
            if (bar) bar.style.width = (p < U1 ? 0 : Math.min(1, (p - U1 - i * SEG) / SEG) * 100) + '%';
          },
        },
      });
      T.to('.intro>*', { opacity: 1, y: 0, stagger: 0.1, duration: 0.35, ease: 'power2.out' }, 0)
        .to('.intro i', { scaleY: 1, duration: 0.35 }, 0.05)
        .to(inner, { y: () => -window.innerHeight * 0.6, duration: 0.8, ease: 'power2.inOut' }, 0.35)
        .to({}, { duration: 0.01 }, DD - 0.01);
    });

    return cleanup;
  }, []);

  return (
    <div className="pw" id="pwa" ref={wrapRef} style={{ '--k': 4.6 }}>
      <section id="arch" aria-label="Our three core services">
        <div className="dome" ref={domeRef}>
          <div className="arcw" ref={arcRef} aria-hidden="true">
            <svg viewBox="0 0 1000 130">
              <defs>
                <path id="arcpath" d="M 40 100 Q 500 40 960 100" />
              </defs>
              <text>
                <textPath href="#arcpath" startOffset="50%" textAnchor="middle">
                  OUR THREE CORE SERVICES
                </textPath>
              </text>
            </svg>
          </div>
          <div className="inner" ref={innerRef}>
            <div className="intro">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" id="ibadge" src={IMAGES.logo} />
              <i />
              <p>A place to build, and to return to, year after year</p>
            </div>
            <div className="slides">
              <div className="stage">
                {SERVICES.map((s) => (
                  <div className="sl" key={s.title}>
                    <h2 className="sh">{s.title}</h2>
                    <div className="si">
                      <div className="iw">
                        <div className="in2" style={{ backgroundImage: s.img }} />
                      </div>
                    </div>
                    <p className="sp">{s.text}</p>
                    <p className="sc">{s.tags}</p>
                  </div>
                ))}
                <div className="pg" role="group" aria-label="Service slider">
                  <button className="pb" aria-label="Previous service" onClick={() => stepRef.current(-1)}>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M10 3.5 5.5 8 10 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span ref={curRef}>01</span>
                  </button>
                  <div className="pt">
                    <b ref={barRef} />
                  </div>
                  <button className="pb" aria-label="Next service" onClick={() => stepRef.current(1)}>
                    <span ref={nextRef}>02</span>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
                <MoreLink
                  ref={moreRef}
                  href={SERVICES[0].href}
                  className="smore"
                  onClick={(e) => {
                    // the href is swapped as slides change, so route to whatever it says now
                    e.preventDefault();
                    router.push(e.currentTarget.getAttribute('href'));
                  }}
                >
                  Explore {SERVICES[0].title}
                </MoreLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
