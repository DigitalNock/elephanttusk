'use client';

import {
  FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaHouse, FaCircleInfo, FaDiagramProject,
  FaBriefcase, FaHandshake, FaEnvelopeOpenText, FaHouseChimney, FaBuilding, FaCouch, FaBorderAll,
  FaChair, FaPaintRoller, FaTableCellsLarge, FaLocationDot, FaPhone, FaEnvelope,
} from 'react-icons/fa6';
import { IMAGES, SITE } from '@/lib/site';
import { NavLink } from './Navbar';
import { ROUTES } from '@/lib/routes';
import { useSite } from './SiteProvider';

const SOCIAL = [
  { k: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { k: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { k: 'youtube', label: 'YouTube', Icon: FaYoutube },
  { k: 'linkedin', label: 'LinkedIn', Icon: FaLinkedinIn },
];

const QUICK = [
  { to: 'top', label: 'Home', Icon: FaHouse },
  { to: 'about', page: ROUTES.about, label: 'About Us', Icon: FaCircleInfo },
  { to: 'proj', page: ROUTES.projectsCompleted, label: 'Projects', Icon: FaDiagramProject },
  { to: 'career', page: ROUTES.career, label: 'Career', Icon: FaBriefcase },
  { to: 'clients', page: ROUTES.clients, label: 'Clients', Icon: FaHandshake },
  { to: 'contact', page: ROUTES.contact, label: 'Contact Us', Icon: FaEnvelopeOpenText },
];

const SERVICES = [
  { to: 'slide', i: 0, page: ROUTES.residential, label: 'Residential', Icon: FaHouseChimney },
  { to: 'slide', i: 1, page: ROUTES.commercial, label: 'Commercial', Icon: FaBuilding },
  { to: 'slide', i: 2, page: ROUTES.interiors, label: 'Interiors', Icon: FaCouch },
  { to: 'svcw', page: ROUTES.marble, label: 'Marble, Granite & Tiles', Icon: FaBorderAll },
  { to: 'svcw', page: ROUTES.furniture, label: 'Furniture', Icon: FaChair },
  { to: 'svcw', page: ROUTES.paintGlass, label: 'Paint Supply & Apply', Icon: FaPaintRoller },
  { to: 'svcw', page: ROUTES.paintGlass, label: 'Glass Partition Work', Icon: FaTableCellsLarge },
];

const icon = (Icon) => <Icon className="fai" aria-hidden="true" />;

export default function Footer() {
  const { openEnquiry, openLegal } = useSite();

  const link = (l) =>
    l.enq ? (
      <a href="#" onClick={(e) => { e.preventDefault(); openEnquiry(l.enq); }}>
        {icon(l.Icon)}<span>{l.label}</span>
      </a>
    ) : (
      <NavLink to={l.to} index={l.i} page={l.page} href="#">
        {icon(l.Icon)}<span>{l.label}</span>
      </NavLink>
    );

  return (
    <footer id="ft">
      <div className="fg">
        <div className="fb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo-full" src={IMAGES.fullLogo} alt="Elephant Tusk, Interiors Beyond Imagination" />
          <p>
            Elephant Tusk is a complete construction and interiors studio, delivering marble, granite, tiles, furniture,
            paint and glass work for homes and businesses.
          </p>
          <div className="fs">
            {SOCIAL.map(({ k, label, Icon }) => {
              const url = SITE.social[k];
              const live = url && url !== '#';
              return (
                <a
                  key={k}
                  href={live ? url : '#'}
                  aria-label={label}
                  {...(live ? { target: '_blank', rel: 'noopener' } : { onClick: (e) => e.preventDefault() })}
                >
                  <Icon className="fai" aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>{QUICK.map((l) => <li key={l.label}>{link(l)}</li>)}</ul>
        </div>
        <div>
          <h4>Our Services</h4>
          <ul>{SERVICES.map((l) => <li key={l.label}>{link(l)}</li>)}</ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul>
            <li>{icon(FaLocationDot)}<span>{SITE.address}</span></li>
            <li><a href={`tel:${SITE.phoneRaw}`}>{icon(FaPhone)}<span>{SITE.phone}</span></a></li>
            <li><a href={`mailto:${SITE.email}`}>{icon(FaEnvelope)}<span>{SITE.email}</span></a></li>
          </ul>
        </div>
      </div>
      <div className="fbar">
        <p>&copy; 2026 Elephant Tusk. All rights reserved.</p>
        <div className="fp">
          <a href="#" onClick={(e) => { e.preventDefault(); openLegal('privacy'); }}>Privacy Policy</a>
          <a href="#" onClick={(e) => { e.preventDefault(); openLegal('terms'); }}>Terms &amp; Conditions</a>
        </div>
        <p>Designed &amp; Developed by <b>Digitalnock India Pvt Ltd</b></p>
      </div>
    </footer>
  );
}
