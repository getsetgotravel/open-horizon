'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Mail, Phone, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';

const EMAIL = 'opn.hrzn@gmail.com';
const endpoint = 'https://formsubmit.co/ajax/' + EMAIL;
const address = '17/6 New Rohtak Road (Opp. Street No. 10), Anand Parbat Industrial Area, New Delhi – 110005, India';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
const ease = [0.22, 1, 0.36, 1];
const heading = 'font-[family-name:var(--font-playfair)] text-[30px] font-medium leading-[1.2] tracking-[-0.035em] text-[#17373C]';
const field = 'mt-2 w-full rounded-none border border-[#CBD9D0] bg-white px-4 py-3 text-[14px] text-[#17373C] placeholder:text-[#89958D] outline-none transition-colors focus:border-[#0E6396] focus:ring-2 focus:ring-[#0E6396]/15 disabled:opacity-60';
const label = 'block text-[12px] font-semibold text-[#3B6248]';

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  const reduced = useReducedMotion();
  return (
    <section className="relative isolate flex min-h-[500px] items-end overflow-hidden bg-[#09262F] text-white md:min-h-[65svh]">
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ scale: 1 }}
        animate={{ scale: reduced ? 1 : 1.065 }}
        transition={{ duration: reduced ? 0 : 8, ease: 'linear' }}
      >
        <Image src="/images/hero/open-horizon-corporate-reception.png" alt="Open Horizon corporate reception" fill priority sizes="100vw" className="object-cover object-center" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 -z-10" style={{ background: 'linear-gradient(90deg,rgba(3,26,33,.97) 0%,rgba(3,26,33,.86) 28%,rgba(3,26,33,.56) 65%,rgba(3,26,33,.22) 100%)' }} />
      <div className="relative mx-auto w-full max-w-[1512px] px-6 pb-14 pt-32 md:px-14 md:pb-20">
        <Reveal>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#D5EAE4]"><span className="h-px w-7 bg-[#A4D2C5]" />Open Horizon · Contact Us</p>
          <h1 className="mt-6 font-[family-name:var(--font-playfair)] text-[clamp(30px,5.6vw,38px)] font-medium leading-[1.1] tracking-[-0.045em]">
            Let's Start <span className="text-[#C3D8C2]">a Conversation.</span>
          </h1>
          <p className="mt-5 max-w-[630px] text-[15px] leading-[1.9] text-white/85 md:text-[17px]">Connect with our team for corporate engagements, event production, visual media, bespoke travel and business partnerships.</p>
          <a href="#enquiry" className="group mt-7 inline-flex min-h-[54px] items-center gap-8 bg-[#0E6396] px-7 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#3B6248]">
            Send an Enquiry <ArrowRight size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function ContactDetails() {
  const rows = [
    { icon: MapPin, title: 'Registered Office', content: <><p className="font-medium text-[#17373C]">Open Horizon Commercials Private Limited</p><p className="mt-1">{address}</p><a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-[12px] font-semibold text-[#0E6396] hover:text-[#3B6248]">Get Directions <ArrowRight size={15} /></a></> },
    { icon: Mail, title: 'Email', content: <a className="break-all hover:text-[#0E6396]" href={`mailto:${EMAIL}`}>{EMAIL}</a> },
    { icon: Phone, title: 'Phone', content: <div className="flex flex-col gap-1"><a href="tel:+919717883777" className="hover:text-[#0E6396]">+91 97178 83777</a><a href="tel:+911141576777" className="hover:text-[#0E6396]">+91 11 4157 6777</a></div> },
  ];
  return (
    <Reveal>
      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#3B6248]">Get in Touch</p>
      <h2 className={`${heading} mt-3`}>We're Here to Help.</h2>
      <div className="mt-6 divide-y divide-[#D4DED8] border-t border-[#D4DED8]">
        {rows.map(({ icon: Icon, title, content }) => (
          <div key={title} className="group flex gap-4 py-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#D4DED8] text-[#0E6396] transition-colors group-hover:bg-[#3B6248] group-hover:text-white"><Icon size={21} strokeWidth={1.6} /></div>
            <div className="min-w-0 flex-1">
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.055em] text-[#3B6248]">{title}</h3>
              <div className="mt-2 text-[15px] leading-[1.75] text-[#52666B]">{content}</div>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

/* No extra package required: Framer Motion confetti burst. */
const colors = ['#0E6396', '#3B6248', '#65B3CF', '#D2AF61', '#A4D2C5', '#EAC4B2'];
const particles = Array.from({ length: 72 }, (_, i) => {
  const angle = (i * 137.508) * Math.PI / 180;
  const distance = 135 + (i % 9) * 38;
  return {
    x: Math.cos(angle) * distance,
    y: Math.sin(angle) * distance + 80,
    color: colors[i % colors.length],
    rotate: 180 + i * 29,
    size: 5 + i % 6,
  };
});

function Celebration({ show }) {
  const reduced = useReducedMotion();
  if (reduced || !show || typeof document === 'undefined') return null;
  return createPortal(
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[300] overflow-hidden">
      <div className="absolute left-1/2 top-[42%]">
        {particles.map((p, i) => (
          <motion.span key={i} className="absolute block"
            style={{ width: p.size, height: p.size * (i % 3 === 0 ? 1 : 1.7), backgroundColor: p.color, borderRadius: i % 3 === 0 ? '50%' : 1 }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
            animate={{ x: [0, p.x * 0.85, p.x], y: [0, p.y - 140, p.y + 150], rotate: p.rotate, opacity: [1, 1, 0], scale: [0.6, 1, 0.7] }}
            transition={{ duration: 1.7 + (i % 5) * 0.12, times: [0, 0.45, 1], ease: 'easeOut', delay: (i % 4) * 0.018 }}
          />
        ))}
      </div>
    </div>,
    document.body
  );
}

function EnquiryForm() {
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [celebrate, setCelebrate] = useState(false);
  const reduced = useReducedMotion();
  const sending = status === 'sending';

  useEffect(() => {
    if (!celebrate) return;
    const timeout = setTimeout(() => setCelebrate(false), 2600);
    return () => clearTimeout(timeout);
  }, [celebrate]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return;
    setStatus('sending');
    setMessage('');
    setCelebrate(false);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, _subject: 'New Open Horizon Website Enquiry', _template: 'table' }),
      });
      const result = await response.json();
      const serverMessage = String(result?.message || '');
      if (/activat(?:e|ion) (?:your|the|this)|activat(?:ion)? (?:required|pending)|confirm your email|verify your email/i.test(serverMessage)) {
        setStatus('error');
        setMessage('The enquiry service is awaiting email activation. Please contact us directly by email.');
        return;
      }
      if (!response.ok || !(result.success === true || result.success === 'true')) {
        throw new Error('Submission was not confirmed');
      }
      form.reset();
      setStatus('success');
      setCelebrate(true);
    } catch (error) {
      setStatus('error');
      setMessage('Your enquiry could not be confirmed. Please try again or email us directly.');
    }
  }

  return (
    <Reveal delay={0.1}>
      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#3B6248]">Your Enquiry</p>
      <h2 className={`${heading} mt-3`}>Tell Us What You Have in Mind.</h2>
      <p className="mt-3 text-[15px] leading-[1.75] text-[#52666B]">Share your requirements and our team will get in touch.</p>

      <form onSubmit={handleSubmit} className="mt-7" aria-busy={sending}>
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={label}>Full Name *<input name="name" required maxLength={120} autoComplete="name" className={field} placeholder="Your name" disabled={sending} /></label>
          <label className={label}>Email Address *<input type="email" name="email" required maxLength={254} autoComplete="email" className={field} placeholder="you@example.com" disabled={sending} /></label>
          <label className={label}>Phone Number<input type="tel" name="phone" maxLength={25} autoComplete="tel" className={field} placeholder="+91" disabled={sending} /></label>
          <label className={label}>Company / Organisation<input name="company" maxLength={150} autoComplete="organization" className={field} placeholder="Company name" disabled={sending} /></label>
          <label className={`${label} sm:col-span-2`}>Area of Interest *
            <select name="service" required defaultValue="" className={field} disabled={sending}>
              <option value="" disabled>Select a service</option>
              <option>MAGNUM — Events & Production</option>
              <option>ImageCraft — Photography & Visual Production</option>
              <option>GetSetGo — Travel & MICE</option>
              <option>Corporate Partnerships</option>
              <option>General Enquiry</option>
            </select>
          </label>
          <label className={`${label} sm:col-span-2`}>Your Message *
            <textarea name="message" required rows={5} maxLength={3000} className={`${field} resize-y`} placeholder="Tell us about your requirements..." disabled={sending} />
          </label>
        </div>
        <p className="mt-4 text-[12px] leading-relaxed text-[#617478]">Your enquiry is processed by FormSubmit to forward it to our team. Please do not include payment or other sensitive information.</p>
        <button type="submit" disabled={sending} className="group mt-5 inline-flex min-h-[54px] items-center justify-center gap-8 bg-[#0E6396] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#3B6248] disabled:cursor-wait disabled:opacity-70">
          {sending ? 'Sending Enquiry...' : 'Send Enquiry'}
          {sending ? <Loader2 size={18} className="motion-safe:animate-spin" /> : <ArrowRight size={18} className="transition-transform motion-safe:group-hover:translate-x-1" />}
        </button>

        <div aria-live="polite" aria-atomic="true">
          <AnimatePresence mode="wait">
            {status === 'success' && (
              <motion.div key="success" initial={reduced ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="mt-5 flex items-start gap-3 border border-[#B9D4C0] bg-[#F0F5F2] p-4 text-[#3B6248]">
                <CheckCircle2 size={29} className="shrink-0" />
                <div><p className="font-semibold">Enquiry submitted successfully!</p><p className="mt-1 text-sm">Thank you for connecting with Open Horizon.</p></div>
              </motion.div>
            )}
            {status === 'error' && (
              <motion.div key="error" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                <AlertCircle size={21} className="shrink-0" />
                <p>{message} <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a></p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </form>
      <Celebration show={celebrate} />
    </Reveal>
  );
}

export default function ContactPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#F8F7F3] font-[family-name:var(--font-inter)]">
      <Hero />
      <section id="enquiry" className="scroll-mt-24 bg-[#F8F7F3] px-6 py-14 md:px-14 md:py-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          <ContactDetails />
          <div className="min-w-0 lg:border-l lg:border-[#D4DED8] lg:pl-12">
            <EnquiryForm />
          </div>
        </div>
      </section>
      <section className="bg-white px-6 py-10 md:px-14">
        <Reveal className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div><h2 className={heading}>Prefer to Visit Us?</h2><p className="mt-2 text-[15px] leading-relaxed text-[#52666B]">Our registered office is in Anand Parbat Industrial Area, New Delhi.</p></div>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[52px] shrink-0 items-center gap-6 border border-[#0E6396] px-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6396] transition-colors hover:bg-[#3B6248] hover:text-white hover:border-[#3B6248]">View on Google Maps <ArrowRight size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" /></a>
        </Reveal>
      </section>
    </main>
  );
}
