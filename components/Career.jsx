'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { SITE } from '@/lib/site';
import { getService, serviceHref } from '@/lib/innerservice';
import { ROLES, EXPERIENCE, PERKS } from '@/lib/careers';

const EMPTY = { name: '', phone: '', email: '', position: '', experience: '', location: '', message: '' };
const MAX_FILE = 5 * 1024 * 1024; // 5 MB
const FILE_TYPES = ['.pdf', '.doc', '.docx'];

/* ---------- validation rules (edit here) ---------- */
export function validate(v, file) {
  const e = {};
  const name = v.name.trim();
  if (!name) e.name = 'Please enter your name.';
  else if (name.length < 2) e.name = 'Name looks too short.';
  else if (!/^[A-Za-z][A-Za-z .'-]*$/.test(name)) e.name = 'Use letters only.';

  // Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 in front
  const phone = v.phone.replace(/[\s()-]/g, '');
  if (!phone) e.phone = 'Please enter your phone number.';
  else if (!/^(?:\+?91|0)?[6-9]\d{9}$/.test(phone)) e.phone = 'Enter a valid 10-digit mobile number.';

  const email = v.email.trim();
  if (!email) e.email = 'Please enter your email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = 'Enter a valid email address.';

  if (!v.position) e.position = 'Please choose a position.';
  if (!v.experience) e.experience = 'Please choose your experience.';

  if (file) {
    const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
    if (!FILE_TYPES.includes(ext)) e.resume = 'Upload a PDF or Word file.';
    else if (file.size > MAX_FILE) e.resume = 'File must be under 5 MB.';
  }

  if (v.message.trim().length > 1000) e.message = 'Please keep it under 1000 characters.';
  return e;
}

/* ---------- send the application (connect your API / email service here) ---------- */
async function sendApplication(formData) {
  // Example:
  // const res = await fetch('/api/career', { method: 'POST', body: formData });
  // if (!res.ok) throw new Error('Failed');
  console.log('Career application', Object.fromEntries(formData.entries()));
  await new Promise((r) => setTimeout(r, 700));
}

/* ---------- shared Tailwind class sets ---------- */
const LABEL = 'grid gap-1.5 text-left text-[.85rem] text-[#6b6459]';
const INPUT =
  'w-full rounded-lg border border-[#ddd3c4] bg-white px-4 py-3 text-base text-[#1c1a17] outline-none transition-colors placeholder:text-[#b3a99a] focus:border-[#a37036] focus:ring-2 focus:ring-[#a37036]/20';
const INPUT_BAD = '!border-[#b3261e] focus:!ring-[#b3261e]/20';
const ERR = 'text-[.8rem] text-[#b3261e]';
const REQ = <i aria-hidden="true" className="not-italic text-[#b3261e]">*</i>;

export default function Career() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const fileRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [state, setState] = useState('idle'); // idle | sending | done | error

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-cr]', { opacity: 0, y: 40, stagger: 0.08, duration: 0.9, ease: 'power3.out', delay: 0.15 });
    }, ref);
    return () => ctx.revert();
  }, []);

  const set = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (tried) setErrors(validate(next, file));
  };
  const onChange = (e) => set(e.target.name, e.target.value);
  const onBlur = (e) => {
    const f = e.target.name;
    const err = validate(values, file)[f];
    setErrors((p) => ({ ...p, [f]: values[f] || tried ? err : undefined }));
  };
  const onFile = (e) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    setErrors((p) => ({ ...p, resume: validate(values, f).resume }));
  };

  // "Apply" on a role: fill the position and move to the form
  const applyFor = (title) => {
    set('position', title);
    setErrors((p) => ({ ...p, position: undefined }));
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => formRef.current?.querySelector('[name="name"]')?.focus({ preventScroll: true }), 500);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setTried(true);
    const errs = validate(values, file);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => fd.append(k, v.trim()));
    if (file) fd.append('resume', file);
    setState('sending');
    try {
      await sendApplication(fd);
      setState('done');
    } catch {
      setState('error');
    }
  };

  const reset = () => {
    setValues(EMPTY);
    setFile(null);
    setErrors({});
    setTried(false);
    setState('idle');
    if (fileRef.current) fileRef.current.value = '';
  };

  const err = (k) => errors[k] && <small id={`cr-${k}-e`} role="alert" className={ERR}>{errors[k]}</small>;
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `cr-${k}-e` : undefined });

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-start gap-10 [grid-template-areas:'intro'_'form'_'roles'] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[5vw] lg:gap-y-0 lg:[grid-template-areas:'form_intro'_'form_roles']"
    >
      {/* ---------- right top: intro (first on mobile) ---------- */}
      <div className="[grid-area:intro]">
        <p data-cr className="mb-4 text-[.74rem] font-medium uppercase tracking-[.3em] text-[#94622b]">We&rsquo;re hiring</p>
        <h2 data-cr className="font-display text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.12]">
          Skilled hands for every layer of a space
        </h2>
        <p data-cr className="mt-4 max-w-[34rem] text-[#6b6459]">
          From design to the final coat, our own crews do the work. If you take pride in a clean finish, we&rsquo;d like
          to hear from you.
        </p>

        <ul data-cr className="mt-6 grid list-none gap-2 p-0">
          {PERKS.map((p) => (
            <li key={p} className="flex gap-3 text-[.95rem] text-[#3d362e]">
              <span aria-hidden="true" className="mt-[.45rem] h-1.5 w-1.5 flex-none rotate-45 bg-[#a37036]" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- left: application form (between intro and roles on mobile) ---------- */}
      <div
        ref={formRef}
        data-cr
        className="scroll-mt-28 rounded-2xl border border-[#e8e1d6] bg-[#f6f3ee] p-6 shadow-[0_30px_60px_-40px_rgba(52,36,27,.45)] md:p-9 [grid-area:form] lg:sticky lg:top-28"
      >
        {state === 'done' ? (
          <div role="status" className="py-10 text-center">
            <p className="mb-3 text-[.74rem] font-medium uppercase tracking-[.3em] text-[#94622b]">Application sent</p>
            <h2 className="font-display text-[clamp(1.7rem,3vw,2.3rem)]">Thank you, {values.name.trim().split(' ')[0]}.</h2>
            <p className="mx-auto mt-3 max-w-[28rem] text-[#6b6459]">
              We have your application for <b className="text-[#1c1a17]">{values.position}</b>. Our team will contact you if
              your profile matches an opening.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-7 rounded-full bg-[#94622b] px-8 py-3 text-white transition-colors hover:bg-[#1c1a17]"
            >
              Send another application
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)]">Apply now</h2>
            <p className="mb-6 mt-1 text-[.9rem] text-[#6b6459]">Fields marked * are required.</p>

            <form onSubmit={onSubmit} noValidate className="grid gap-4">
              <label className={LABEL}>
                <span>Full name {REQ}</span>
                <input name="name" value={values.name} onChange={onChange} onBlur={onBlur} autoComplete="name" maxLength={60}
                  className={`${INPUT} ${errors.name ? INPUT_BAD : ''}`} {...aria('name')} />
                {err('name')}
              </label>

              <div className="grid gap-4 md:grid-cols-2">
                <label className={LABEL}>
                  <span>Phone {REQ}</span>
                  <input name="phone" type="tel" inputMode="tel" value={values.phone} onChange={onChange} onBlur={onBlur}
                    autoComplete="tel" maxLength={16} className={`${INPUT} ${errors.phone ? INPUT_BAD : ''}`} {...aria('phone')} />
                  {err('phone')}
                </label>
                <label className={LABEL}>
                  <span>Email {REQ}</span>
                  <input name="email" type="email" value={values.email} onChange={onChange} onBlur={onBlur}
                    autoComplete="email" maxLength={100} className={`${INPUT} ${errors.email ? INPUT_BAD : ''}`} {...aria('email')} />
                  {err('email')}
                </label>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className={LABEL}>
                  <span>Position {REQ}</span>
                  <select name="position" value={values.position} onChange={onChange} onBlur={onBlur}
                    className={`${INPUT} ${errors.position ? INPUT_BAD : ''}`} {...aria('position')}>
                    <option value="">Select a role</option>
                    {ROLES.map((r) => <option key={r.title}>{r.title}</option>)}
                    <option>Other</option>
                  </select>
                  {err('position')}
                </label>
                <label className={LABEL}>
                  <span>Experience {REQ}</span>
                  <select name="experience" value={values.experience} onChange={onChange} onBlur={onBlur}
                    className={`${INPUT} ${errors.experience ? INPUT_BAD : ''}`} {...aria('experience')}>
                    <option value="">Select</option>
                    {EXPERIENCE.map((x) => <option key={x}>{x}</option>)}
                  </select>
                  {err('experience')}
                </label>
              </div>

              <label className={LABEL}>
                <span>Current location</span>
                <input name="location" value={values.location} onChange={onChange} placeholder="e.g. Bommanahalli, Bengaluru"
                  maxLength={80} className={INPUT} />
              </label>

              <label className={LABEL}>
                <span>Resume (PDF or Word, up to 5 MB)</span>
                <input ref={fileRef} name="resume" type="file" accept=".pdf,.doc,.docx" onChange={onFile}
                  className={`${INPUT} cursor-pointer py-2.5 text-[.9rem] file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#34241b] file:px-4 file:py-1.5 file:text-[.8rem] file:text-white ${errors.resume ? INPUT_BAD : ''}`}
                  {...aria('resume')} />
                {err('resume')}
              </label>

              <label className={LABEL}>
                <span>Message</span>
                <textarea name="message" rows={3} value={values.message} onChange={onChange} onBlur={onBlur} maxLength={1000}
                  placeholder="Tell us about the work you have done"
                  className={`${INPUT} resize-y ${errors.message ? INPUT_BAD : ''}`} {...aria('message')} />
                {err('message')}
              </label>

              {state === 'error' && (
                <p role="alert" className={ERR}>Something went wrong. Please try again or call us.</p>
              )}

              <button
                type="submit"
                disabled={state === 'sending'}
                className="mt-1 w-full rounded-full bg-[#94622b] px-8 py-3.5 text-base text-white transition-colors hover:bg-[#1c1a17] disabled:cursor-wait disabled:opacity-60 md:w-auto md:justify-self-start"
              >
                {state === 'sending' ? 'Sending…' : 'Submit application'}
              </button>
            </form>
          </>
        )}
      </div>

      {/* ---------- right bottom: open roles (last on mobile) ---------- */}
      <div className="[grid-area:roles]">
        <h3 data-cr className="mb-3 mt-2 text-[.74rem] lg:mt-10 font-medium uppercase tracking-[.24em] text-[#94622b] [font-family:Outfit,sans-serif]">
          Open roles
        </h3>
        <ul data-cr className="m-0 list-none border-t border-[#e8e1d6] p-0">
          {ROLES.map((r) => (
            <li key={r.title} className="flex items-start justify-between gap-4 border-b border-[#e8e1d6] py-4">
              <div className="min-w-0">
                <p className="font-display text-[1.2rem] leading-snug text-[#1c1a17]">{r.title}</p>
                <p className="mt-1 text-[.9rem] leading-relaxed text-[#6b6459]">{r.text}</p>
                <p className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[.78rem]">
                  {r.services.map((slug) => {
                    const s = getService(slug);
                    return s ? (
                      <Link key={slug} href={serviceHref(slug)} className="text-[#94622b] underline-offset-2 hover:underline">
                        {s.menuLabel || s.title}
                      </Link>
                    ) : null;
                  })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => applyFor(r.title)}
                aria-label={`Apply for ${r.title}`}
                className="flex-none rounded-full border border-[#a37036] px-4 py-1.5 text-[.72rem] font-medium uppercase tracking-[.16em] text-[#94622b] transition-colors hover:bg-[#a37036] hover:text-white"
              >
                Apply
              </button>
            </li>
          ))}
        </ul>

        <p data-cr className="mt-6 text-[.9rem] text-[#6b6459]">
          Questions? Call{' '}
          <a href={`tel:${SITE.phoneRaw}`} className="text-[#94622b] hover:underline">{SITE.phone}</a> or email{' '}
          <a href={`mailto:${SITE.email}`} className="break-all text-[#94622b] hover:underline">{SITE.email}</a>.
        </p>
      </div>
    </div>
  );
}