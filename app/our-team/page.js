'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TeamLeadershipSection from '@/components/TeamLeadershipSection';

const ease = [0.22, 1, 0.36, 1];
const serif = 'font-[family-name:var(--font-playfair)] font-medium tracking-[-0.035em]';

const clients = ['Mobikwik', 'Freecharge', 'Shriram Global', 'BusinessWorld', 'Areness Attorneys', 'Images Multimedia', 'Jaypee Group', 'Hitkary Pharmacy', 'Pathways Edumarks', 'AIMA', 'Black Olive Ventures'];
const credentials = [
  { title: 'MSME', subtitle: 'Micro, Small & Medium Enterprises', badge: '/images/hero/msme-badge.png', text: 'Our MSME registration forms part of our formal corporate documentation and reflects our participation in India’s recognised enterprise framework.' },
  { title: 'Ministry of Tourism', subtitle: 'Government of India', badge: '/images/hero/ministry-tourism-badge.png', text: 'Our tourism-sector credentials form part of our institutional documentation, supporting our professional presence in the travel and hospitality industry.' },
];

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div className={className}
    initial={reduced ? false : { opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease }}>
    {children}
  </motion.div>;
}

function Action({ href, children, outline = false }) {
  return <Link href={href} className={`group inline-flex min-h-[54px] items-center justify-between gap-8 border px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:border-[#3B6248] hover:bg-[#3B6248] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${outline ? 'border-white/70 bg-transparent' : 'border-[#0E6396] bg-[#0E6396]'}`}>
    {children}<ArrowRight size={17} aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1" />
  </Link>;
}

function Intro({ label, title, description }) {
  return <Reveal>
    <div className="grid items-start gap-4 border-b border-[#D4DED8] pb-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
      <div>
        <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#3B6248]"><span className="h-px w-7 bg-[#0E6396]" />{label}</p>
        <h2 className={`${serif} mt-2 text-[30px] leading-[1.15] text-[#17373C]`}>{title}</h2>
      </div>
      {description && <p className="text-[15px] leading-[1.75] text-[#52666B]">{description}</p>}
    </div>
  </Reveal>;
}

function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate h-[100svh] min-h-[690px] overflow-hidden bg-[#09262F] text-white">

      {/* BACKGROUND IMAGE */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: reduced ? 1 : 1.065 }}
        transition={{
          duration: reduced ? 0 : 8,
          ease: 'linear',
        }}
      >
        <Image
          src="/images/hero/our-team.png"
          alt="Open Horizon Team"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* GRADIENT OVERLAY */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(
            90deg,
            rgba(3,26,33,0.98) 0%,
            rgba(3,26,33,0.90) 25%,
            rgba(3,26,33,0.65) 50%,
            rgba(3,26,33,0.35) 75%,
            rgba(3,26,33,0.20) 100%
          )`,
        }}
      />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex h-full w-[90%] max-w-[1440px] items-end pb-[115px] md:pb-[135px]">

        <motion.div
          className="max-w-[920px]"
          initial={
            reduced ? false : { opacity: 0, y: 28 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* EYEBROW */}
          <div className="flex items-center gap-3">
            <span className="h-px w-7 shrink-0 bg-[#A4D2C5]" />

            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#D5EAE4]">
              Open Horizon · Our Team
            </p>
          </div>

          {/* HEADING */}
          <h1 className="mt-7 font-[family-name:var(--font-playfair)] text-[clamp(30px,5.6vw,38px)] font-medium leading-[1.1] tracking-[-0.045em]">
            The Minds Behind{" "}
            <span className="text-[#C3D8C2]">
              Our Enterprise.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-7 max-w-[630px] text-[15px] leading-[1.9] text-white/85 md:text-[17px]">
            We are a family of 50+ diligent and pragmatic
            professionals, bringing together domain specialists,
            creative talent and execution experts, and growing.
          </p>

          {/* BUTTONS */}
          <div className="mt-9 flex flex-wrap gap-3">

            <Link
              href="#leadership"
              className="group inline-flex min-h-[54px] items-center justify-between gap-8 bg-[#0787A6] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#176B5C]"
            >
              Meet Our Team

              <ArrowRight
                size={18}
                strokeWidth={1.7}
                className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/who-we-are#ecosystem"
              className="inline-flex min-h-[54px] items-center border border-white/60 px-7 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-white hover:text-[#17383D]"
            >
              Our Ecosystem
            </Link>

          </div>
        </motion.div>
      </div>
    </section>
  );
}



function Credentials() {
  return <section id="credentials" className="scroll-mt-24 bg-[#F8F7F3] px-6 py-12 md:px-14 md:py-16">
    <div className="mx-auto max-w-[1400px]">
      <Intro label="Corporate Documentation" title="Government Registrations" description="Our corporate registrations and institutional credentials reflect our commitment to responsible business practices, professionalism and transparency." />
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {credentials.map((item, index) => <Reveal key={item.title} delay={index * 0.1}><article className="group flex items-start gap-5 border-b border-[#D4DED8] pb-5">
          <div className="relative h-[108px] w-[80px] shrink-0"><Image src={item.badge} alt={`${item.title} decorative badge`} fill sizes="80px" className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-105" /></div>
          <div><h3 className={`${serif} text-[25px] text-[#17373C]`}>{item.title}</h3><p className="text-[13px] font-medium text-[#3B6248]">{item.subtitle}</p><p className="mt-2 text-[15px] leading-[1.7] text-[#52666B]">{item.text}</p></div>
        </article></Reveal>)}
      </div>
    </div>
  </section>;
}
function Partnerships() {
  return (
    <section
      id="partnerships"
      className="group relative isolate overflow-hidden bg-[#09262F] px-6 py-12 text-white md:px-14 md:py-16"
    >
      {/* Background Image */}
      <Image
        src="/images/hero/open-horizon-luxury-executive-office.png"
        alt="Executive office interior"
        fill
        sizes="100vw"
        className="-z-10 object-cover transition-transform duration-1000 motion-safe:group-hover:scale-[1.02]"
      />

      {/* Balanced Blue Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#09262F]/75" />

      {/* Centered Content */}
      <div className="mx-auto max-w-[1400px] text-center">
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#C3D8C2]">
            Strategic Partnerships
          </p>

          <h2
            className={`${serif} mx-auto mt-4 max-w-[1000px] text-[30px] leading-[1.2]`}
          >
            Connecting Opportunities.{" "}
            <span className="text-[#C3D8C2]">
              Creating Long-Term Value.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-[800px] text-[16px] leading-[1.8] text-white/90">
            We view corporate organisations, premium hospitality
            groups and institutional clients as long-term partners.
            By aligning complementary expertise, professional
            networks and operational resources, we seek to create
            meaningful opportunities for mutual growth.
          </p>
        </Reveal>

        <Reveal
          delay={0.2}
          className="mt-6 flex justify-center"
        >
          <Action href="/contact" outline>
            Start a Conversation
          </Action>
        </Reveal>
      </div>
    </section>
  );
}

export default function OurTeamPage() {
  return <main className="w-full overflow-x-hidden bg-[#F8F7F3] font-[family-name:var(--font-inter)]">
    <Hero />
    <TeamLeadershipSection />

 
    <Credentials />
    <Partnerships />
  </main>;
}
