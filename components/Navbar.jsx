'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SERVICES as SERVICE_PAGES, serviceHref } from '@/lib/innerservice';
import { ROUTES } from '@/lib/routes';
import { gsap, ScrollTrigger, onSiteReady } from '@/lib/gsap';
import { IMAGES, SITE } from '@/lib/site';
import { useSite } from './SiteProvider';

const Chevron = ({ size }) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width={size} height={size}>
    <path d="M3.5 6 8 10.5 12.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// built from lib/innerservice.js, so every service page in that file appears here automatically
const SERVICES = SERVICE_PAGES.map((s) => ({
  label: s.menuLabel || s.title,
  page: serviceHref(s.slug),
}));
const PROJECTS = [
  { label: 'Completed Projects', page: ROUTES.projectsCompleted },
  { label: 'On-going Projects', page: ROUTES.projectsOngoing },
];

/** Same-page section id for each scroll target. */
const sectionId = (to) => (to === 'top' ? '' : to === 'slide' ? 'pwa' : to);

/**
 * With `page`: always opens that inner page (e.g. Services -> /services/residential).
 * Without `page`, on the home page: scrolls to the section instead of following the hash.
 * Without `page`, on inner pages: goes back to the home page at that section
 * (full load, so the home animations start fresh).
 */
export function NavLink({ to, index, href, page, children, className, ...rest }) {
  const { go, setMenuOpen } = useSite();
  const onHome = usePathname() === '/';
  const close = () => setMenuOpen(false);

  // links that have an inner page (Services) always open that page, on every page
  if (page)
    return (
      <Link href={page} className={className} {...rest} onClick={close}>
        {children}
      </Link>
    );

  if (!onHome) {
    const id = sectionId(to);
    return (
      <a href={id ? `/#${id}` : '/'} className={className} {...rest} onClick={close}>
        {children}
      </a>
    );
  }

  return (
    <a
      href={href || (to === 'top' ? '#hero' : to === 'slide' ? '#pwa' : `#${to}`)}
      className={className}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        go(to, index);
      }}
    >
      {children}
    </a>
  );
}

export default function Navbar() {
  const { menuOpen, setMenuOpen, openEnquiry } = useSite();
  const [openDd, setOpenDd] = useState(null);
  const navRef = useRef(null);
  const onHome = usePathname() === '/';

  // close desktop dropdowns on outside click / Escape
  useEffect(() => {
    const close = (e) => !e.target.closest?.('.dd') && setOpenDd(null);
    const esc = (e) => e.key === 'Escape' && setOpenDd(null);
    document.addEventListener('click', close);
    window.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('click', close);
      window.removeEventListener('keydown', esc);
    };
  }, []);

  // hidden until the preloader finishes, then turns solid after the hero
  useEffect(() => {
    if (!onHome) return; // inner pages: no preloader, show the bar straight away
    const nav = navRef.current;
    gsap.set(nav, { yPercent: -100, opacity: 0 });
    const off = onSiteReady(() => gsap.to(nav, { yPercent: 0, opacity: 1, duration: 1, ease: 'power3.out' }));
    const st = ScrollTrigger.create({
      trigger: '#about',
      start: 'top top+=70',
      endTrigger: 'footer',
      end: 'bottom bottom',
      toggleClass: { targets: nav, className: 'solid' },
    });
    return () => {
      off();
      st.kill();
    };
  }, [onHome]);

  // toggle via classList so React re-renders never wipe GSAP's "solid" class
  useEffect(() => {
    navRef.current?.classList.toggle('menu', menuOpen);
  }, [menuOpen]);

  const closeAll = () => setOpenDd(null);

  const dropdown = (key, label, items) => (
    <li className={`dd${openDd === key ? ' open' : ''}`}>
      <button
        type="button"
        className="ddb"
        aria-haspopup="true"
        aria-expanded={openDd === key}
        onClick={(e) => {
          e.stopPropagation();
          setOpenDd(openDd === key ? null : key);
        }}
      >
        {label}
        <Chevron />
      </button>
      <ul className="dm" onClick={closeAll}>
        {items}
      </ul>
    </li>
  );

  return (
    <>
      <nav id="nav" ref={navRef} aria-label="Main">
        <NavLink to="top" className="flex items-center" aria-label={`${SITE.name} home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-full" src={IMAGES.fullLogo} alt={`${SITE.name}, ${SITE.tagline}`} />
        </NavLink>

        <ul className="nl">
          <li><NavLink to="top">Home</NavLink></li>
          <li><NavLink page={ROUTES.about}>About Us</NavLink></li>
          {dropdown(
            'svc',
            'Services',
            SERVICES.map((s) => (
              <li key={s.page}><NavLink page={s.page}>{s.label}</NavLink></li>
            ))
          )}
          {dropdown(
            'proj',
            'Projects',
            PROJECTS.map((p) => (
              <li key={p.page}><NavLink page={p.page}>{p.label}</NavLink></li>
            ))
          )}
          <li>
            <NavLink page={ROUTES.career}>Career</NavLink>
          </li>
          <li><NavLink page={ROUTES.clients}>Clients</NavLink></li>
          <li><NavLink page={ROUTES.contact}>Contact Us</NavLink></li>
        </ul>

        <span className="nr">
          <button type="button" className="enq" onClick={() => openEnquiry('General enquiry')}>
            Enquire Here
          </button>
          <button id="mb" type="button" aria-expanded={menuOpen} aria-controls="mm" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </span>
      </nav>

      <div id="mm" className={menuOpen ? 'open' : ''}>
        <ul>
          <li><NavLink to="top">Home</NavLink></li>
          <li><NavLink page={ROUTES.about}>About Us</NavLink></li>
          <li>
            <details>
              <summary>Services<Chevron /></summary>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.page}><NavLink page={s.page}>{s.label}</NavLink></li>
                ))}
              </ul>
            </details>
          </li>
          <li>
            <details>
              <summary>Projects<Chevron /></summary>
              <ul>
                {PROJECTS.map((p) => (
                  <li key={p.page}><NavLink page={p.page}>{p.label}</NavLink></li>
                ))}
              </ul>
            </details>
          </li>
          <li>
            <NavLink page={ROUTES.career}>Career</NavLink>
          </li>
          <li><NavLink page={ROUTES.clients}>Clients</NavLink></li>
          <li><NavLink page={ROUTES.contact}>Contact Us</NavLink></li>
        </ul>
        <button type="button" className="btn" onClick={() => openEnquiry('General enquiry')}>
          Enquire Here
        </button>
      </div>
    </>
  );
}