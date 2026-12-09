'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';

const EMPTY = { name: '', phone: '', email: '', message: '' };

/* ---------- validation rules (edit here) ---------- */
export function validate(v) {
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

  const msg = v.message.trim();
  if (!msg) e.message = 'Tell us a little about your project.';
  else if (msg.length < 10) e.message = 'Please add a few more details (10+ characters).';
  else if (msg.length > 1000) e.message = 'Please keep it under 1000 characters.';
  return e;
}

/* ---------- send the enquiry (connect your API / email service here) ---------- */
async function sendEnquiry(data) {
  // Example:
  // const res = await fetch('/api/enquiry', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data),
  // });
  // if (!res.ok) throw new Error('Failed');
  console.log('Service enquiry', data);
  await new Promise((r) => setTimeout(r, 600));
}

/**
 * Enquiry popup for a service page. The service field is filled in and locked.
 * Open it from a parent with: ref.current.open()
 */
const ServiceEnquiry = forwardRef(function ServiceEnquiry({ service }, ref) {
  const dlgRef = useRef(null);
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [state, setState] = useState('idle'); // idle | sending | done | error

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTried(false);
    setState('idle');
  };

  useImperativeHandle(ref, () => ({
    open() {
      reset();
      document.documentElement.style.overflow = 'hidden';
      dlgRef.current?.showModal();
      setTimeout(() => formRef.current?.querySelector('[name="name"]')?.focus(), 50);
    },
  }));

  const close = () => dlgRef.current?.close();

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (tried) setErrors(validate(next)); // live feedback after the first submit
  };

  const onBlur = (e) => {
    const f = e.target.name;
    const err = validate(values)[f];
    setErrors((p) => ({ ...p, [f]: values[f] || tried ? err : undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setTried(true);
    const errs = validate(values);
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setState('sending');
    try {
      await sendEnquiry({
        service: service.title,
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
      });
      setState('done');
    } catch {
      setState('error');
    }
  };

  const field = (name, label, props = {}) => {
    const bad = !!errors[name];
    const common = {
      name,
      value: values[name],
      onChange,
      onBlur,
      'aria-invalid': bad,
      'aria-describedby': bad ? `sve-${name}-e` : undefined,
      className: bad ? '!border-b-[#b3261e]' : undefined,
      ...props,
    };
    return (
      <label>
        <span>
          {label} <i aria-hidden="true" className="not-italic text-[#b3261e]">*</i>
        </span>
        {props.rows ? <textarea {...common} /> : <input {...common} />}
        {bad && (
          <small id={`sve-${name}-e`} role="alert" className="text-[.8rem] text-[#b3261e]">
            {errors[name]}
          </small>
        )}
      </label>
    );
  };

  // same look as the header's "Enquire Here" popup (.enqd / .ep / .er / .ex in globals.css)
  return (
    <dialog
      ref={dlgRef}
      className="enqd"
      aria-labelledby="sve-t"
      onClose={() => (document.documentElement.style.overflow = '')}
      onClick={(e) => e.target === dlgRef.current && close()}
    >
      <div className="ep">
        <button type="button" className="ex" aria-label="Close enquiry form" onClick={close}>
          &times;
        </button>

        {state === 'done' ? (
          <div role="status" className="py-6 text-center">
            <p className="eb">Enquiry sent</p>
            <h2>Thank you, {values.name.trim().split(' ')[0]}.</h2>
            <p className="mb-6 text-[#6b6459]">
              We have your enquiry for <b className="text-[#1c1a17]">{service.title}</b>. Our team will contact you
              within one working day.
            </p>
            <button type="button" className="btn" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <>
            <p className="eb">Enquire now</p>
            <h2 id="sve-t">Tell us about your project</h2>
            <form ref={formRef} onSubmit={onSubmit} noValidate>
              <label>
                <span>Service</span>
                <input
                  name="service"
                  value={service.title}
                  readOnly
                  aria-readonly="true"
                  tabIndex={-1}
                  className="cursor-default rounded !border-0 !bg-[#f6f3ee] !px-3 font-medium !text-[#5a4a3a]"
                />
              </label>
              <div className="er">
                {field('name', 'Name', { autoComplete: 'name', maxLength: 60 })}
                {field('phone', 'Phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', maxLength: 16 })}
              </div>
              {field('email', 'Email', { type: 'email', autoComplete: 'email', maxLength: 100 })}
              {field('message', 'Message', { rows: 3, maxLength: 1000 })}
              {state === 'error' && (
                <p role="alert" className="text-[.9rem] text-[#b3261e]">
                  Something went wrong. Please try again or call us.
                </p>
              )}
              <button className="btn justify-self-start disabled:cursor-wait disabled:opacity-60" type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Sending…' : 'Send enquiry'}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
});

export default ServiceEnquiry;
