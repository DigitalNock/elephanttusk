'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { ENQUIRY_TYPES, LEGAL } from '@/lib/site';
import { navigateTo } from '@/lib/navigation';

const SiteContext = createContext(null);
export const useSite = () => useContext(SiteContext);

export default function SiteProvider({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [enqType, setEnqType] = useState(ENQUIRY_TYPES[0]);
  const [enqStatus, setEnqStatus] = useState('');
  const [legalKey, setLegalKey] = useState('privacy');
  const enqRef = useRef(null);
  const legalRef = useRef(null);
  const openerRef = useRef(null);

  // lock page scroll while the mobile menu is open
  // (skip the first run so it doesn't undo the preloader's scroll lock)
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    document.documentElement.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1200 && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const showDialog = (dlg) => {
    openerRef.current = document.activeElement;
    document.documentElement.style.overflow = 'hidden';
    dlg.showModal();
    if (!prefersReducedMotion())
      gsap.fromTo(dlg.querySelector('.ep'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' });
  };

  const hideDialog = (dlg) => {
    if (!dlg || !dlg.open) return;
    if (prefersReducedMotion()) return dlg.close();
    gsap.to(dlg.querySelector('.ep'), { y: 20, opacity: 0, duration: 0.25, onComplete: () => dlg.close() });
  };

  const onDialogClose = () => {
    document.documentElement.style.overflow = '';
    openerRef.current?.focus?.();
  };

  const openEnquiry = useCallback((type = 'General enquiry') => {
    setMenuOpen(false);
    setEnqType(ENQUIRY_TYPES.includes(type) ? type : ENQUIRY_TYPES[0]);
    setEnqStatus('');
    showDialog(enqRef.current);
  }, []);

  const openLegal = useCallback((key) => {
    setMenuOpen(false);
    setLegalKey(key);
    showDialog(legalRef.current);
  }, []);

  const go = useCallback((target, index) => {
    setMenuOpen(false);
    navigateTo(target, index);
  }, []);

  const value = useMemo(
    () => ({ menuOpen, setMenuOpen, openEnquiry, openLegal, go }),
    [menuOpen, openEnquiry, openLegal, go]
  );

  const submitEnquiry = (e) => {
    e.preventDefault();
    // TODO: connect to your API / email service here
    setEnqStatus('Thank you. Our team will contact you within one working day.');
    e.currentTarget.reset();
    setEnqType(ENQUIRY_TYPES[0]);
    setTimeout(() => hideDialog(enqRef.current), 1800);
  };

  const legal = LEGAL[legalKey];

  return (
    <SiteContext.Provider value={value}>
      {children}

      <dialog
        ref={enqRef}
        className="enqd"
        aria-labelledby="enqt"
        onClose={onDialogClose}
        onClick={(e) => e.target === enqRef.current && hideDialog(enqRef.current)}
      >
        <div className="ep">
          <button type="button" className="ex" aria-label="Close enquiry form" onClick={() => hideDialog(enqRef.current)}>
            &times;
          </button>
          <p className="eb">Enquire here</p>
          <h2 id="enqt">Tell us about your project</h2>
          <form onSubmit={submitEnquiry}>
            <div className="er">
              <label>
                Name
                <input required name="n" autoComplete="name" />
              </label>
              <label>
                Phone
                <input required name="p" type="tel" autoComplete="tel" />
              </label>
            </div>
            <label>
              Email
              <input name="e" type="email" autoComplete="email" />
            </label>
            <label>
              Enquiry type
              <select name="t" value={enqType} onChange={(e) => setEnqType(e.target.value)}>
                {ENQUIRY_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label>
              Message
              <textarea rows={3} name="m" />
            </label>
            <button className="btn" type="submit">
              Send enquiry
            </button>
            <p id="enqs" role="status">
              {enqStatus}
            </p>
          </form>
        </div>
      </dialog>

      <dialog
        ref={legalRef}
        className="enqd"
        aria-labelledby="lgt"
        onClose={onDialogClose}
        onClick={(e) => e.target === legalRef.current && hideDialog(legalRef.current)}
      >
        <div className="ep">
          <button type="button" className="ex" aria-label="Close" onClick={() => hideDialog(legalRef.current)}>
            &times;
          </button>
          <h2 id="lgt">{legal.title}</h2>
          <div className="lgb">
            {legal.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </dialog>
    </SiteContext.Provider>
  );
}
