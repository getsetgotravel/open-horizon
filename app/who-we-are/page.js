'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Building2, Layers3, ShieldCheck, Camera } from 'lucide-react';

const images = {
  executive: '/images/hero/open-horizon-about-us.png',
  reception: '/images/hero/open-horizon-corporate-reception.png',
  events: '/images/hero/magnum-vertical.png',
  studio: '/images/hero/Imagecraft-vertical.png',
  travel: '/images/hero/getsetgo verticals.png',
  strategic: '/images/hero/open-horizon-luxury-executive-office.png',
};
const ease = [0.22, 1, 0.36, 1];
const heading = 'font-[family-name:var(--font-playfair)] text-[clamp(30px,4vw,38px)] font-medium leading-[1.2] tracking-[-0.035em]';
const body = 'text-[15px] md:text-[16px] leading-[1.95] text-[#52666B]';
const about = [
  'Open Horizon is an integrated enterprise platform operating at the intersection of luxury hospitality, live experiences, high-definition visual media and bespoke travel. We specialise in event management and production, corporate travel and MICE, professional photography and visual production.',
  'We operate on a relationship-led business model, act as a single-window partner for corporates, luxury hotel chains and institutional clients. Where live-event execution is typically fragmented across disparate vendors, Open Horizon brings enterprise-grade governance, capital resilience and end-to-end operational synergy.',
  'Our three specialist verticals — Magnum, GetSetGo and ImageCraft — operate under centralised corporate stewardship, with a shared commitment to professional service, dependable execution and one accountable interface. Each vertical retains its own identity, dedicated capabilities and operational focus, while the wider Open Horizon platform enables businesses and hospitality partners to access multiple services through a connected ecosystem.',
  'Our tagline, “Infinite Possibilities” represents our ability to bring diverse expertise together, explore opportunities beyond conventional service boundaries and create lasting value through professional relationships.',
];
const verticals = [
  { name: 'MAGNUM', category: 'EVENT MANAGEMENT & PRODUCTION', tagline: 'Luxury Celebrations & Grand Experiences', image: images.events, href: '/magnum', text: 'Creative event planning, design, technical production and professionally managed execution across corporate events, conferences, weddings, social celebrations, fashion and live entertainment. Supported by established vendor networks and an understanding of premium hospitality operations.' },
  { name: 'ImageCraft', category: 'PHOTOGRAPHY & VISUAL PRODUCTION', tagline: 'Framing Moments. Crafting Memories.', image: images.studio, href: '/imagecraft', text: 'Professional photography, cinematography, commercial visual content and event documentation, supported by extensive production infrastructure, experienced creative professionals and specialist technical capabilities.' },
  { name: 'GetSetGo', category: 'TRAVEL & MICE', tagline: 'Happy Escapes, Personally Managed.', image: images.travel, href: '/getsetgo', text: 'Corporate travel management, executive travel assistance, MICE programmes, group movements and bespoke domestic and international journeys, supported by hospitality and destination partnerships and a relationship-led service model.' },
];
const strengths = [
  { icon: Building2, title: 'Asset-Backed Business Model', text: 'Company-owned offices, warehouses and established infrastructure strengthen operational independence and resource flexibility.' },
  { icon: Layers3, title: 'Financial Resilience', text: 'A lean fixed-cost structure and disciplined resource management support commercial competitiveness and long-term business stability.' },
  { icon: ShieldCheck, title: 'Operational Governance', text: 'Structured workflows, standard operating procedures and professional accountability underpin planning and execution.' },
  { icon: Camera, title: 'Technical & Creative Infrastructure', text: 'Professional production equipment, photography systems, editing resources and specialist technical networks support diverse assignments.' },
];
function Reveal({ children, className = '', delay = 0, x = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 28, x }} whileInView={{ opacity: 1, y: 0, x: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : delay, ease }}>{children}</motion.div>;
}
function Eyebrow({ children, light = false, center = false }) {
  return <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}><span className={`h-px w-8 ${light ? 'bg-white/70' : 'bg-[#3B6248]'}`} /><span className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${light ? 'text-white/90' : 'text-[#3B6248]'}`}>{children}</span>{center && <span className="h-px w-8 bg-[#3B6248]" />}</div>;
}
function SectionTitle({ eyebrow, title, description, center = false }) {
  return <div className={center ? 'mx-auto max-w-[780px] text-center' : ''}><Reveal><Eyebrow center={center}>{eyebrow}</Eyebrow></Reveal><Reveal delay={0.08}><h2 className={`${heading} mt-5 text-[#17373C]`}>{title}</h2></Reveal>{description && <Reveal delay={0.16}><p className={`${body} mt-5 ${center ? 'mx-auto' : ''} max-w-[720px]`}>{description}</p></Reveal>}</div>;
}
function Button({ href, children, outline = false }) {
  return <Link href={href} className={`group inline-flex min-h-[54px] items-center justify-between gap-8 border px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.09em] text-white transition-all duration-500 hover:border-[#3B6248] hover:bg-[#3B6248] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${outline ? 'border-white/70 bg-transparent' : 'border-[#0E6396] bg-[#0E6396]'}`}><span>{children}</span><ArrowRight size={19} strokeWidth={1.7} className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" /></Link>;
}
function Photo({ src, alt, className = '', priority = false, sizes = '100vw' }) {
  return <div className={`relative overflow-hidden bg-[#17373C] ${className}`}><Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" /></div>;
}
function Hero() {
  const reduced = useReducedMotion();
  return <section aria-label="Open Horizon introduction" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#09262F] text-white">
    <motion.div className="absolute inset-0" initial={{ scale: reduced ? 1 : 1.07 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 2.5, ease }}><Photo src={images.executive} alt="Illustrative corporate conference room" priority className="h-full w-full" /></motion.div>
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05263D]/95 via-[#0A3B59]/70 to-[#0E6396]/15" />
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071F2D]/65 to-transparent" />
    <div className="relative z-10 mx-auto w-[90%] max-w-[1440px] pb-20 pt-36 md:pb-32">
      <Reveal><Eyebrow light>WHO WE ARE · OPEN HORIZON</Eyebrow></Reveal>
      <div className="mt-7 overflow-hidden"><motion.h1 initial={reduced ? false : { y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 1, ease }} className="max-w-[850px] font-[family-name:var(--font-playfair)] text-[clamp(32px,5vw,52px)] font-medium leading-[1.15] tracking-[-0.04em]">The Enterprise Behind <span className="text-[#C3D8C2]">the Experience.</span></motion.h1></div>
      <Reveal delay={0.2}><p className="mt-6 max-w-[650px] text-[16px] leading-[1.9] text-white/90">A connected enterprise bringing together specialist expertise in luxury hospitality, live experiences, visual production and bespoke travel.</p></Reveal>
      <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3"><Button href="#corporate-profile">Our Corporate Profile</Button><Button href="#ecosystem" outline>Our Ecosystem</Button></Reveal>
    </div>
  </section>;
}
function WhoWeAre() {
  return <section id="corporate-profile" className="scroll-mt-24 overflow-hidden bg-[#F8F7F3] px-6 py-20 md:px-14 md:py-28"><div className="mx-auto max-w-[1400px]">
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
      <div><SectionTitle eyebrow="CORPORATE PROFILE" title="About Open Horizon." />{about.slice(0,2).map((text,i)=><Reveal key={i} delay={0.1+i*0.08}><p className={`${body} mt-5 text-justify`}>{text}</p></Reveal>)}<Reveal delay={0.25} className="mt-8"><Button href="/our-team">Meet Our Team</Button></Reveal></div>
      <Reveal x={24}><div className="group relative"><div className="absolute -bottom-3 -right-3 h-2/3 w-2/3 border-b-2 border-r-2 border-[#3B6248]" /><div className="relative overflow-hidden"><Photo src={images.reception} alt="Illustrative corporate reception interior" sizes="(max-width: 1024px) 100vw, 45vw" className="h-[420px] transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none md:h-[520px]" /></div><div className="absolute bottom-5 left-5 max-w-[290px] bg-gradient-to-br from-[#0E6396] to-[#3B6248] p-6 text-white shadow-xl"><p className="font-[family-name:var(--font-playfair)] text-[25px] leading-snug">Professional Integrity.<br />Institutional Strength.</p></div></div></Reveal>
    </div>
    <div className="mt-14 grid gap-10 border-t border-[#D4DED8] pt-10 lg:grid-cols-[1.2fr_0.8fr]"><Reveal><p className={`${body} text-justify`}>{about[2]}</p></Reveal><Reveal delay={0.12}><div className="border-l-2 border-[#0E6396] pl-6"><h3 className={`${heading} text-[#3B6248]`}>Infinite Possibilities.</h3><p className={`${body} mt-4`}>{about[3]}</p></div></Reveal></div>
  </div></section>;
}
function Ecosystem() {
  return <section id="ecosystem" className="scroll-mt-24 bg-white px-6 py-20 md:px-14 md:py-28"><div className="mx-auto max-w-[1400px]"><SectionTitle center eyebrow="OUR ECOSYSTEM" title="Our Specialist Businesses." description="Distinct identities. Complementary expertise. One coordinated enterprise." />
    <div className="mt-12 grid gap-7 lg:grid-cols-3">{verticals.map((item,i)=><Reveal key={item.name} delay={i*0.12} className="h-full"><Link href={item.href} className="group relative flex h-full flex-col overflow-hidden border border-[#D9E2DB] bg-[#F8F7F3] transition-all duration-500 hover:-translate-y-2 hover:border-[#0E6396] hover:shadow-xl motion-reduce:transform-none"><div className="relative overflow-hidden"><Photo src={item.image} alt={`${item.name} representative visual`} sizes="(max-width: 1024px) 100vw, 33vw" className="aspect-[4/3] transition-transform duration-700 group-hover:scale-110 motion-reduce:transform-none" /><div className="absolute inset-0 bg-gradient-to-t from-[#09262F]/80 to-transparent" /><div className="absolute bottom-5 left-6 right-6 text-white"><h3 className="font-[family-name:var(--font-playfair)] text-[34px]">{item.name}</h3><p className="mt-1 text-sm text-white/90">{item.tagline}</p></div></div><div className="flex flex-1 flex-col p-7"><p className="text-[11px] font-semibold tracking-wider text-[#3B6248]">{item.category}</p><p className={`${body} mt-4 flex-1`}>{item.text}</p><span className="mt-7 flex items-center justify-between border-t border-[#D9E2DB] pt-5 text-[11px] font-semibold uppercase tracking-wider text-[#0E6396]">Explore {item.name}<ArrowRight size={19} className="transition-transform group-hover:translate-x-1" /></span></div><span className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#0E6396] to-[#3B6248] transition-transform duration-500 group-hover:scale-x-100" /></Link></Reveal>)}</div>
    <Reveal className="mt-12 border-l-2 border-[#3B6248] bg-[#F0F5F2] p-7 md:p-9"><Eyebrow>ONE CORPORATE FRAMEWORK</Eyebrow><p className={`${body} mt-4`}>Together, these capabilities allow Open Horizon to serve as a coordinated business partner for corporate organisations, premium hotels and institutional clients, bringing together creative expertise, travel and hospitality solutions, production resources and professional execution under one corporate framework.</p></Reveal>
  </div></section>;
}
function Foundation() {
  return <section id="foundation" className="scroll-mt-24 bg-gradient-to-br from-[#EDF5FA] via-[#F8F7F3] to-[#E8F0EA] px-6 py-20 md:px-14 md:py-28"><div className="mx-auto max-w-[1400px]"><SectionTitle eyebrow="CORPORATE STRENGTH" title="Our Business Foundation." description="The resources and operating principles that support our specialist businesses." /><div className="mt-10 grid gap-6 md:grid-cols-2">{strengths.map(({icon:Icon,title,text},i)=><Reveal key={title} delay={i*0.08} className="h-full"><article className="group relative h-full overflow-hidden border border-[#D4E1DD] bg-white/90 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#0E6396] hover:shadow-lg motion-reduce:transform-none"><div className="flex items-start gap-5"><div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#EAF3F6] text-[#0E6396] transition-colors group-hover:bg-[#3B6248] group-hover:text-white"><Icon size={27} strokeWidth={1.5} /></div><div><h3 className="font-[family-name:var(--font-playfair)] text-[25px] text-[#17373C]">{title}</h3><p className={`${body} mt-3`}>{text}</p></div></div><span className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#0E6396] to-[#3B6248] transition-transform duration-500 group-hover:scale-x-100" /></article></Reveal>)}</div><Reveal className="mt-9"><Button href="/infrastructure">Explore Our Infrastructure</Button></Reveal></div></section>;
}
const credentials = [
  { title: 'MSME', category: 'CORPORATE REGISTRATION', subtitle: 'Micro, Small & Medium Enterprises', badge: '/images/hero/msme-badge.png', text: 'Our MSME registration forms part of our formal corporate documentation and reflects our participation in India’s recognised enterprise framework.' },
  { title: 'Ministry of Tourism', category: 'TOURISM CREDENTIAL', subtitle: 'Government of India', badge: '/images/hero/ministry-tourism-badge.png', text: 'Our tourism-sector credentials form part of our institutional documentation, supporting our professional presence in the travel and hospitality industry.' },
];
function Credentials() {
  return <section id="credentials" className="relative isolate overflow-hidden bg-[#F8F6F0] px-6 py-16 md:px-14"><div className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center" style={{backgroundImage: "linear-gradient(90deg,rgba(185,218,240,.48),rgba(255,255,255,.15),rgba(185,218,240,.48)),url('/images/hero/corporate-background-450.png')"}} /><div className="mx-auto max-w-[1100px]"><SectionTitle center eyebrow="CORPORATE DOCUMENTATION" title="Corporate Registrations & Credentials" description="Our corporate registrations and institutional credentials reflect our commitment to responsible business practices, professionalism and transparency." /><div className="mx-auto mt-8 grid max-w-[850px] gap-6 md:grid-cols-2">{credentials.map((item,i)=><Reveal key={item.title} delay={i*0.12} className="h-full"><article className="group h-full rounded-xl border border-[#E2CEAB] bg-white p-6 shadow-md transition-all duration-500 hover:-translate-y-1 hover:border-[#C49A51] hover:shadow-xl motion-reduce:transform-none"><div className="flex items-start justify-between"><Image src={item.badge} alt={`${item.title} decorative badge`} width={1086} height={1448} sizes="72px" className="h-[85px] w-[72px] object-contain transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none" /><span className="font-[family-name:var(--font-playfair)] text-2xl italic text-[#BD9452]">0{i+1}</span></div><p className="mt-3 text-[11px] font-semibold tracking-wider text-[#3B6248]">{item.category}</p><h3 className="mt-2 font-[family-name:var(--font-playfair)] text-[25px] text-[#17373C]">{item.title}</h3><p className="mt-1 text-sm text-[#3B6248]">{item.subtitle}</p><p className={`${body} mt-3`}>{item.text}</p></article></Reveal>)}</div></div></section>;
}
function Partnerships() {
  return <section id="partnerships" className="group relative isolate min-h-[580px] overflow-hidden bg-[#092B40] text-white"><div className="absolute inset-0 overflow-hidden"><Photo src={images.strategic} alt="Illustrative executive office interior" className="h-full w-full transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none" /></div><div className="absolute inset-0 bg-gradient-to-r from-[#05243B]/95 via-[#0B456C]/80 to-[#0E6396]/30" /><div className="relative mx-auto grid min-h-[580px] w-[90%] max-w-[1400px] items-center gap-12 py-20 lg:grid-cols-[1.2fr_0.8fr]"><div><Reveal><Eyebrow light>CONNECT WITH OPEN HORIZON</Eyebrow><h2 className={`${heading} mt-6 text-white`}>Building Long-Term<br /><span className="text-[#C3D8C2]">Relationships.</span></h2></Reveal><Reveal delay={0.12}><p className="mt-6 max-w-[640px] text-[16px] leading-[1.95] text-white/90">We view corporate organisations, premium hospitality groups and institutional clients as long-term partners. By aligning complementary expertise, professional networks and operational resources, we seek to create meaningful opportunities for mutual growth.</p></Reveal><Reveal delay={0.22} className="mt-8"><Button href="/contact" outline>Start a Conversation</Button></Reveal></div><Reveal x={20} delay={0.15} className="hidden lg:block"><div className="border-l border-white/50 pl-10 font-[family-name:var(--font-playfair)] text-[30px] italic leading-[1.65] text-white/90">Professional Relationships.<br />Coordinated Solutions.<br />Lasting Value.</div></Reveal></div></section>;
}
export default function WhoWeArePage() {
  return <main className="w-full overflow-x-hidden bg-[#F8F7F3] font-[family-name:var(--font-inter)]"><Hero /><WhoWeAre /><Ecosystem /><Foundation /><Credentials /><Partnerships /></main>;
}
