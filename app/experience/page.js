'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, CalendarDays } from 'lucide-react';



const images = {
  hero: '/images/hero/heroimg.png',
  sanskriti: '/images/hero/sanskriti-banquet.png',
  royal: '/images/hero/royal-palace.png',
  dazzle: '/images/hero/dazzle.png',
  festival: '/images/hero/music.png',
  partnerships: '/images/hero/open-horizon-luxury-executive-office.png',
};

const slides = [
  {
    
    eyebrow: 'OPEN HORIZON · OUR PROFESSIONAL LEGACY',
    line1: 'Portfolio of',
    line2: 'Experience & Associations',
    description:
      'A distinguished portfolio of landmark projects, prestigious engagements\n and strategic associations, reflecting our multidisciplinary expertise, operational sophistication and commitment to exceptional execution\n across diverse industries.',
    image:  '/images/hero/experience.png',
    cta: 'Selected Engagements',
    href: '#associations',
  }
  
];

const engagements = [
  { name: 'Mobikwik', src: '/images/hero/mobikwik.png' },
  { name: 'Freecharge', src: '/images/hero/freecharge.png' },
  { name: 'Shriram Global', src: '/images/hero/shriram-global.png' },
  { name: 'BusinessWorld', src: '/images/hero/businessworld.png' },
  { name: 'Areness Attorneys', src: '/images/hero/areness-attorneys.png' },
  { name: 'Images Multimedia', src: '/images/hero/images-multimedia.png', dark: true },
  { name: 'Jaypee Group', src: '/images/hero/jaypee-group.png' },
  { name: 'Hitkary Pharmacy', src: '/images/hero/hitkary-pharmacy.png' },
  { name: 'Pathways Edumarks', src: null },
  { name: 'AIMA', src: '/images/hero/aima.png' },
  { name: 'Black Olive Ventures', src: '/images/hero/black-olive-ventures.png' },
];

const headingClass = 'font-[family-name:var(--font-playfair)] text-[32px] md:text-[38px] font-medium leading-[1.22] tracking-[-0.035em]';
const bodyClass = 'text-[15px] md:text-[16px] leading-[1.85] tracking-[-0.01em]';
const projects = [
  { id: 'sanskriti-banquet', category: 'Luxury Hospitality', title: 'Sanskriti Banquet', location: 'West Delhi', period: '2016–2024', image: images.sanskriti,
    paragraphs: ['Sanskriti was one of the largest four-star luxury banquet venues in West Delhi. With a carpet area spanning over 55,000 sq. ft. across three halls and a combined capacity of more than 2,000 guests, its scale and versatility made it a prominent destination for grand weddings, elaborate receptions and large-scale celebrations.'],
    facts: [['55,000+', 'Sq. ft. carpet area'], ['03', 'Banquet halls'], ['2,000+', 'Guest capacity']] },
  { id: 'royal-palace', category: 'Weddings & Cultural Experiences', title: 'Royal Palace', location: 'South West Delhi', period: '2022–Present', image: images.royal,
    paragraphs: ['Royal Palace is one of the leading wedding and event venues, spread across three acres. It features a lavish dining hall and beautifully landscaped grounds.', 'In addition to weddings and receptions, we regularly organise large-scale cultural and festive events at the property, including Dandiya celebrations, Karwa Chauth and Teej melas, and other community events.'],
    facts: [['3 Acres', 'Venue area'], ['Cultural', 'Festive experiences']] },
  { id: 'dazzle', category: 'International Fashion & Pageantry', title: 'Dazzle', subtitle: 'Annual International Fashion & Pageant Event', location: 'Crowne Plaza, Rohini', period: '2022–Present', recent: 'Recent edition: October 2026', image: images.dazzle, dark: true,
    paragraphs: ['Dazzle is an annual international fashion and pageant event with participants from across Asia and Europe, including Poland, Russia, Kazakhstan, Nepal and other destinations.', 'We manage participant stays, city tours, portfolio shoots, grooming and pageant training. The five-day event includes stage setup, sound, LED screens, photography, participant coordination and preliminary rounds, culminating in a grand finale featuring celebrity judges.'],
    facts: [['05 Days', 'Event duration'], ['Asia & Europe', 'Participant reach']] },
  { id: 'delhi-music-festival', category: 'Live Entertainment', title: 'Delhi Music Festival', location: 'Major Dhyan Chand National Stadium, New Delhi', period: 'September 2023', image: images.festival,
    paragraphs: ['A three-day music and entertainment festival hosted at the iconic Major Dhyan Chand National Stadium, featuring a diverse line-up of established and emerging artists. The festival witnessed performances by Maninder Buttar, Lost Stories, Madhur Sharma, MZ Bella and several other artists, drawing an estimated 2,000+ attendees per day.', 'The event also brought together numerous brands, commercial partners and vendors, creating a vibrant platform combining live entertainment, audience engagement and brand presence.'],
    facts: [['03 Days', 'Festival duration'], ['2,000+', 'Estimated daily attendees']] },
];

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
function Eyebrow({ children, light = false }) {
  return <div className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] ${light ? 'text-[#D5EAE4]' : 'text-[#367264]'}`}><span className={`h-px w-8 shrink-0 ${light ? 'bg-[#A4D2C5]' : 'bg-[#397666]'}`} />{children}</div>;
}
function Photo({ src, alt, className = '', priority = false, sizes = '100vw' }) {
  return <div className={`relative overflow-hidden bg-[#173D43] ${className}`}><Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" /></div>;
}
function EditorialLink({ href, children }) {
  return <Link href={href} className="group inline-flex min-h-[54px] items-center gap-8 bg-[#0787A6] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#174F43]">{children}<ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Link>;
}


function Hero() {
  const reduced = useReducedMotion();
  const slide = slides[0];

  return (
    <section
      aria-label="Open Horizon introduction"
      className="relative isolate h-[100svh] min-h-[690px] overflow-hidden bg-[#09262F] text-white"
    >

      {/* SINGLE BACKGROUND IMAGE */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: reduced ? 1 : 1.065 }}
        transition={{
          duration: 8,
          ease: 'linear',
        }}
      >
        <Photo
    src={slide.image}
    alt="Open Horizon premium corporate interior"
    priority
    className="h-full w-full"
  />
      </motion.div>

      {/* LEFT-SIDE GRADIENT */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(3, 26, 33, 0.98) 0%,
              rgba(3, 26, 33, 0.90) 25%,
              rgba(3, 26, 33, 0.65) 50%,
              rgba(3, 26, 33, 0.35) 75%,
              rgba(3, 26, 33, 0.20) 100%
            )
          `,
        }}
      />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex h-full w-[90%] max-w-[1440px] items-end pb-[115px] md:pb-[135px]">

        <motion.div
          className="max-w-[920px]"
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <Eyebrow light>
            {slide.eyebrow}
          </Eyebrow>

          <h1 className="mt-7 font-[family-name:var(--font-playfair)] text-[clamp(30px,5.6vw,38px)] font-medium leading-[1.1] tracking-[-0.045em]">
            {slide.line1}{" "}
            <span className="inline text-[#C3D8C2]">
              {slide.line2}
            </span>
          </h1>

          <p className="mt-7 max-w-[630px] whitespace-pre-line text-[15px] leading-[1.9] text-white/85 md:text-[17px]">
            {slide.description}
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-9 flex flex-wrap gap-3">

            <Link
              href={slide.href}
              className="group inline-flex min-h-[54px] items-center gap-8 bg-[#087F9D] px-6 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-[#176B5C]"
            >
              {slide.cta}

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#experience"
              className="inline-flex min-h-[54px] items-center border border-white/60 px-7 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-white hover:text-[#17383D]"
            >
              Explore Our Experience
            </Link>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrackRecord() {
  return <section className="bg-[#F8F7F3] px-6 py-16 md:px-14 md:py-24">
    <div className="mx-auto max-w-[1400px]">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal><Eyebrow>Our Professional Experience</Eyebrow><h2 className={`${headingClass} mt-5 text-[#17373C]`}>Multidisciplinary Expertise & Operational Excellence</h2></Reveal>
        <Reveal delay={0.1}><p className={`${bodyClass} text-justify text-[#647579]`}>Our track record is defined by scale, precision, and uncompromising accountability. We bring together creative expertise, advanced technical capabilities, and rigorous operational discipline to manage complex requirements through a single, coordinated framework.</p><p className={`${bodyClass} mt-4 text-justify text-[#647579]`}>From institutional planning to on-ground execution, our experience spans high-stakes, fast-paced environments where timing, presentation, and meticulous attention to detail are paramount.</p></Reveal>
      </div>
      <div className="mt-12 grid grid-cols-2 border-y border-[#D4DFD7] md:grid-cols-4">
        {[['2016','Earliest listed engagement'],['55,000+','Sq. ft. at Sanskriti'],['2,000+','Sanskriti guest capacity'],['Asia & Europe','International pageant reach']].map(([value,label]) => <div key={label} className="border-b border-[#D4DFD7] px-4 py-7 md:border-b-0 md:border-r md:last:border-r-0"><p className="font-[family-name:var(--font-playfair)] text-[30px] text-[#0787A6] md:text-[36px]">{value}</p><p className="mt-2 text-[13px] text-[#647579]">{label}</p></div>)}
      </div>
    </div>
  </section>;
}
function Projects() {
  return <section id="experience" className="scroll-mt-24 bg-[#F8F7F3] pb-16 md:pb-24">
  <div className="mx-auto max-w-[1400px] px-6 pb-10 md:px-14">
  <Reveal>
    <div className="mx-auto max-w-[900px] text-center">

      {/* CENTERED EYEBROW */}
      <div className="flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-[#397666]" />

        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#367264]">
          Selected Engagements
        </p>

        <span className="h-px w-8 bg-[#397666]" />
      </div>

      {/* CENTERED HEADING */}
      <h2 className={`${headingClass} mt-5 text-[#17373C]`}>
        Signature Projects & Experiences.
      </h2>

    </div>
  </Reveal>
</div>
    {projects.map((project,index) => <article key={project.id} id={project.id} className={`scroll-mt-24 px-6 py-12 md:px-14 md:py-16 ${project.dark ? 'bg-[#0D3B3C] text-white' : index % 2 ? 'bg-[#F0EEE7]' : 'bg-[#F8F7F3]'}`}>
      <div className="mx-auto grid max-w-[1400px] items-center gap-9 lg:grid-cols-2 lg:gap-20">
        <Reveal className={index % 2 ? 'lg:order-2' : ''}><div className="group overflow-hidden rounded-[12px] shadow-[0_15px_40px_rgba(0,0,0,0.14)]"><Photo src={project.image} alt={project.title} sizes="(max-width: 1024px) 100vw, 45vw" className="aspect-[4/3] w-full transition-transform duration-700 group-hover:scale-[1.035]" /></div></Reveal>
        <Reveal delay={0.1} className={index % 2 ? 'lg:order-1' : ''}>
          <Eyebrow light={project.dark}>{String(index+1).padStart(2,'0')} / {project.category}</Eyebrow>
          <h3 className={`${headingClass} mt-4 ${project.dark ? 'text-white' : 'text-[#15383B]'}`}>{project.title}</h3>
          {project.subtitle && <p className="mt-2 text-[16px] font-medium text-[#B7D9C7]">{project.subtitle}</p>}
          <div className={`mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] ${project.dark ? 'text-white/75' : 'text-[#397666]'}`}><span className="flex items-center gap-2"><MapPin size={15} className="shrink-0"/>{project.location}</span><span className="flex items-center gap-2"><CalendarDays size={15}/>{project.period}</span></div>
          {project.recent && <p className="mt-3 text-[12px] font-semibold uppercase tracking-wide text-[#B7D9C7]">{project.recent}</p>}
          {project.paragraphs.map(p => <p key={p} className={`${bodyClass} text-justify mt-4 ${project.dark ? 'text-white/80' : 'text-[#5E6F69]'}`}>{p}</p>)}
          <div className={`mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t pt-5 ${project.dark ? 'border-white/25' : 'border-[#D4DFD7]'}`}>{project.facts.map(([value,label]) => <div key={label}><p className={`font-[family-name:var(--font-playfair)] text-[26px] ${project.dark ? 'text-[#B7D9C7]' : 'text-[#0787A6]'}`}>{value}</p><p className={`text-[12px] ${project.dark ? 'text-white/70' : 'text-[#647579]'}`}>{label}</p></div>)}</div>
        </Reveal>
      </div>
    </article>)}
  </section>;
}
function Associations() {
  return <section id="associations" className="scroll-mt-24 bg-[#F2F5F1] px-6 py-16 md:px-14 md:py-24"><div className="mx-auto max-w-[1400px]">
    <Reveal><div className="mx-auto max-w-[850px] text-center"><div className="flex justify-center"><Eyebrow>Our Clientele</Eyebrow></div><h2 className={`${headingClass} mt-5 text-[#15383B]`}>Trusted Across Industries</h2><p className={`${bodyClass} mt-5 text-[#647579]`}>Our professional engagements span leading banks, insurance companies, media houses and players across the construction, cement and steel industries. Some of our major clients include:</p></div></Reveal>
    <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 md:gap-5">
      {engagements.map(({ name, src, dark }, index) => (
        <Reveal key={name} delay={(index % 4) * 0.05}>
          <div className="group flex h-full min-h-[158px] flex-col items-center justify-center rounded-[10px] border border-[#DCE5DF] bg-white px-4 py-5 text-center shadow-[0_6px_20px_rgba(18,58,49,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#91B9A8]">
            {src && (
              <div className={`relative mb-3 h-[64px] w-full max-w-[200px] ${dark ? 'rounded bg-[#173D43]' : ''}`}>
                <Image
                  src={src}
                  alt={`${name} logo`}
                  fill
                  sizes="(max-width: 768px) 40vw, 200px"
                  className={`object-contain ${dark ? 'p-2' : ''}`}
                />
              </div>
            )}
            <h3 className="text-[15px] font-semibold text-[#173E40] md:text-[17px]">{name}</h3>
          </div>
        </Reveal>
      ))}
    </div>
  </div></section>;
}
function Partnerships() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0C2C35] text-white">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={images.partnerships}
          alt="Open Horizon strategic partnerships"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* GRADIENT OVERLAY */}
     
<div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061D26]/95 via-[#072630]/85 to-[#072630]/50" />

      {/* SECTION CONTENT */}
      <div className="relative mx-auto grid w-[90%] max-w-[1400px] items-center gap-10 py-20 md:py-24 lg:grid-cols-[1fr_0.8fr]">

        <Reveal>
          <Eyebrow light>
            Strategic Partnerships
          </Eyebrow>

          <h2 className={`${headingClass} mt-6`}>
            Connecting Opportunities.
            <br />
            <span className="text-[#C3D8C2]">
              Creating Long-Term Value.
            </span>
          </h2>

          <p className={`${bodyClass} mt-5 max-w-[600px] text-justify text-white/85`}>
            We view corporate organisations, premium hospitality
            groups and institutional clients as long-term partners.
            By aligning complementary expertise, professional
            networks and operational resources, we seek to create
            meaningful opportunities for mutual growth.
          </p>

          <div className="mt-8">
            <EditorialLink href="/contact">
              Start a Conversation
            </EditorialLink>
          </div>
        </Reveal>

        <Reveal className="hidden border-l border-white/35 pl-10 lg:block">
          <p className="font-[family-name:var(--font-playfair)] text-[30px] italic leading-[1.55] text-white/85">
            Professional Relationships.
            <br />
            Coordinated Solutions.
            <br />
            Lasting Value.
          </p>
        </Reveal>

      </div>
    </section>
  );
}
export default function ExperiencePage() {
  return <main className="w-full overflow-x-hidden bg-[#F8F7F3] font-[family-name:var(--font-inter)]"><Hero/><TrackRecord/><Projects/><Associations/><Partnerships/></main>;
}
