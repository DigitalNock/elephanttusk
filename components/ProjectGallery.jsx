'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { getService, serviceHref } from '@/lib/innerservice';
import { PROJECT_PAGES, projectsByStatus } from '@/lib/projects';

const serviceName = (slug) => {
  const s = getService(slug);
  return s ? s.menuLabel || s.title : '';
};

/* ---------- status badge ---------- */
function Badge({ status }) {
  return status === 'ongoing' ? (
    <span className="inline-flex items-center gap-2 rounded-full bg-[#1c140f]/80 px-3 py-1 text-[.68rem] font-medium uppercase tracking-[.16em] text-[#f3e6d3] backdrop-blur">
      <span className="relative flex h-2 w-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#5fd18a] motion-reduce:hidden" />
        <span className="relative h-2 w-2 rounded-full bg-[#5fd18a]" />
      </span>
      On-going
    </span>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-full bg-[#1c140f]/80 px-3 py-1 text-[.68rem] font-medium uppercase tracking-[.16em] text-[#f3e6d3] backdrop-blur">
      <span aria-hidden="true" className="text-[#d2a465]">✓</span> Completed
    </span>
  );
}

/* ---------- progress bar (ongoing, only if `progress` is set) ---------- */
function Progress({ value, dark = false }) {
  if (value == null) return null;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="mt-3">
      <div className={`mb-1 flex justify-between text-[.75rem] ${dark ? 'text-[#bfb2a0]' : 'text-[#6b6459]'}`}>
        <span>Progress</span>
        <span>{v}%</span>
      </div>
      <div className={`h-1.5 overflow-hidden rounded-full ${dark ? 'bg-white/15' : 'bg-[#e8e1d6]'}`} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-[#d2a465] to-[#94622b]" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

/* ---------- full-screen viewer ---------- */
function Viewer({ project, onClose }) {
  const dlg = useRef(null);
  const [i, setI] = useState(0);
  const n = project?.images.length || 0;

  useEffect(() => {
    if (!project) return;
    setI(0);
    dlg.current?.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const key = (e) => {
      if (e.key === 'ArrowRight') setI((x) => (x + 1) % n);
      if (e.key === 'ArrowLeft') setI((x) => (x - 1 + n) % n);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [project, n]);

  if (!project) return null;
  const close = () => dlg.current?.close();

  return (
    <dialog
      ref={dlg}
      onClose={onClose}
      onClick={(e) => e.target === dlg.current && close()}
      aria-labelledby="pv-title"
      className="m-auto max-h-[94vh] w-[min(1100px,94vw)] overflow-auto rounded-2xl bg-[#1c140f] p-0 text-white backdrop:bg-black/80"
    >
      <div className="grid md:grid-cols-[1.5fr_1fr]">
        {/* image */}
        <div className="relative bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={project.images[i]} alt={`${project.title}, photo ${i + 1} of ${n}`} className="block aspect-[4/3] h-full w-full object-cover" />
          {n > 1 && (
            <>
              <button type="button" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-xl text-white backdrop-blur transition-colors hover:bg-[#a37036]">
                &#8249;
              </button>
              <button type="button" onClick={() => setI((x) => (x + 1) % n)} aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-xl text-white backdrop-blur transition-colors hover:bg-[#a37036]">
                &#8250;
              </button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-3 py-1 text-[.75rem] backdrop-blur">
                {i + 1} / {n}
              </span>
            </>
          )}
        </div>

        {/* details */}
        <div className="relative flex flex-col p-6 md:p-8">
          <button type="button" onClick={close} aria-label="Close"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-2xl leading-none text-white/80 transition-colors hover:bg-white/10 hover:text-white">
            &times;
          </button>
          <div><Badge status={project.status} /></div>
          <h2 id="pv-title" className="mt-4 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">{project.title}</h2>
          <p className="mt-1 text-[.9rem] text-[#d2a465]">
            {serviceName(project.service)} · {project.location}
            {project.year ? ` · ${project.year}` : ''}
          </p>
          <p className="mt-4 leading-relaxed text-[#d9cbb6]">{project.summary}</p>

          {project.scope?.length > 0 && (
            <ul className="mt-5 flex list-none flex-wrap gap-2 p-0">
              {project.scope.map((s) => (
                <li key={s} className="rounded-full border border-[#d2a465]/40 px-3 py-1 text-[.8rem] text-[#f3e6d3]">{s}</li>
              ))}
            </ul>
          )}

          {project.status === 'ongoing' && (project.progress != null || project.expected) && (
            <div className="mt-5 text-[#d9cbb6]">
              <Progress value={project.progress} dark />
              {project.expected && <p className="mt-2 text-[.85rem]">Expected completion: {project.expected}</p>}
            </div>
          )}

          {n > 1 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {project.images.map((src, k) => (
                <button key={src} type="button" onClick={() => setI(k)} aria-label={`Show photo ${k + 1}`}
                  className={`h-14 w-20 overflow-hidden rounded-md border-2 transition-opacity ${k === i ? 'border-[#d2a465]' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <Link href={serviceHref(project.service)} onClick={close}
            className="mt-auto inline-flex items-center gap-2 pt-7 text-[.78rem] font-medium uppercase tracking-[.18em] text-[#d2a465] transition-colors hover:text-white">
            About our {serviceName(project.service).toLowerCase()} service <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </dialog>
  );
}

/** Completed / on-going projects: tabs, service filter, cards and a photo viewer. */
export default function ProjectGallery({ status = 'completed' }) {
  const ref = useRef(null);
  const all = useMemo(() => projectsByStatus(status), [status]);
  const services = useMemo(() => [...new Set(all.map((p) => p.service))], [all]);
  const [filter, setFilter] = useState('all');
  const [open, setOpen] = useState(null);
  const list = filter === 'all' ? all : all.filter((p) => p.service === filter);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-pg-card]', { opacity: 0, y: 40, stagger: 0.07, duration: 0.8, ease: 'power3.out', clearProps: 'all' });
    }, ref);
    return () => ctx.revert();
  }, [filter, status]);

  const chip = (key, label, count) => (
    <button
      key={key}
      type="button"
      onClick={() => setFilter(key)}
      aria-pressed={filter === key}
      className={`rounded-full border px-4 py-2 text-[.85rem] transition-colors ${
        filter === key ? 'border-[#34241b] bg-[#34241b] text-white' : 'border-[#ddd3c4] bg-white text-[#3d362e] hover:border-[#a37036] hover:text-[#94622b]'
      }`}
    >
      {label} <span className={filter === key ? 'text-[#d2a465]' : 'text-[#a3998a]'}>({count})</span>
    </button>
  );

  return (
    <div ref={ref}>
      {/* completed / ongoing tabs */}
      <div role="navigation" aria-label="Project status" className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border border-[#e8e1d6] bg-[#f6f3ee] p-1">
          {Object.entries(PROJECT_PAGES).map(([key, pg]) => {
            const on = key === status;
            return (
              <Link
                key={key}
                href={pg.path}
                aria-current={on ? 'page' : undefined}
                className={`rounded-full px-5 py-2.5 text-[.8rem] font-medium uppercase tracking-[.14em] transition-colors md:px-7 ${
                  on ? 'bg-[#a37036] text-white shadow' : 'text-[#6b6459] hover:text-[#1c1a17]'
                }`}
              >
                {pg.label} <span className={on ? 'text-white/80' : 'text-[#a3998a]'}>({projectsByStatus(key).length})</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* service filter */}
      {services.length > 1 && (
        <div role="group" aria-label="Filter by service" className="mb-10 flex flex-wrap justify-center gap-2">
          {chip('all', 'All', all.length)}
          {services.map((s) => chip(s, serviceName(s), all.filter((p) => p.service === s).length))}
        </div>
      )}

      {/* cards */}
      {list.length === 0 ? (
        <p className="py-16 text-center text-[#6b6459]">No projects to show here yet.</p>
      ) : (
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {list.map((p) => (
            <li key={p.slug} data-pg-card>
              <button
                type="button"
                onClick={() => setOpen(p)}
                aria-label={`View ${p.title}`}
                className="group block w-full overflow-hidden rounded-2xl bg-white text-left shadow-[0_30px_60px_-40px_rgba(52,36,27,.5)] ring-1 ring-[#e8e1d6] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-35px_rgba(163,112,54,.55)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e6ddd0]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.images[0]} alt="" loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.07]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute left-3 top-3"><Badge status={p.status} /></span>
                  {p.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-[.72rem] text-white backdrop-blur">
                      {p.images.length} photos
                    </span>
                  )}
                  <span className="absolute bottom-3 left-3 translate-y-2 text-[.75rem] font-medium uppercase tracking-[.18em] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    View project &rarr;
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-[.75rem] font-medium uppercase tracking-[.16em] text-[#94622b]">{serviceName(p.service)}</p>
                  <h3 className="mt-1.5 font-display text-[1.4rem] leading-snug text-[#1c1a17]">{p.title}</h3>
                  <p className="mt-1 text-[.88rem] text-[#6b6459]">
                    {p.location}
                    {p.year ? ` · ${p.year}` : ''}
                    {p.status === 'ongoing' && p.expected ? ` · Expected ${p.expected}` : ''}
                  </p>
                  {p.status === 'ongoing' && <Progress value={p.progress} />}
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}

      <Viewer project={open} onClose={() => setOpen(null)} />
    </div>
  );
}
