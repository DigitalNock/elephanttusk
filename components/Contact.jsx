'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { SITE } from '@/lib/site';

export default function Contact() {
  const ref = useRef(null);
  const [status, setStatus] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('h2', { opacity: 0, y: 50, duration: 1, scrollTrigger: { trigger: ref.current, start: 'top 70%' } });
    }, ref);
    return () => ctx.revert();
  }, []);

  const submit = (e) => {
    e.preventDefault();
    // TODO: connect to your API / email service here
    setStatus('Thank you. We will contact you within one working day.');
    e.currentTarget.reset();
  };

  return (
    <section id="contact" className="pad" ref={ref}>
      <div>
        <h2>Tell us about your space.</h2>
        <form onSubmit={submit}>
          <label>
            Name
            <input required name="n" autoComplete="name" />
          </label>
          <label>
            Phone or email
            <input required name="c" autoComplete="email" />
          </label>
          <label>
            Service
            <select name="s" defaultValue="Interiors">
              <option>Interiors</option>
              <option>Marble, Granite &amp; Tiles</option>
              <option>Furniture</option>
              <option>Paint &amp; Glass Partitions</option>
            </select>
          </label>
          <label>
            Project details
            <textarea rows={3} name="m" />
          </label>
          <button className="btn" type="submit">Request a quote</button>
          <div id="ok" role="status">{status}</div>
        </form>
      </div>
      <div className="map">
        <iframe
          title="Our location on Google Maps"
          loading="lazy"
          src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
        />
      </div>
    </section>
  );
}
