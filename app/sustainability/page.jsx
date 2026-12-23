'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, ChevronLeft, ChevronRight, Pause, Play,
  Building2, Sun, Droplets, FileText, Recycle, Leaf,
  Sprout, CloudRain, HeartHandshake, Users, RefreshCw,
  Trees, Waves, CircleCheck,
} from 'lucide-react';



const images = {
  heroOffice: '/images/hero/open-horizon-luxury-executive-office.png',
  heroResources: '/images/hero/open-horizon-corporate-reception.png',
  heroFuture: '/images/hero/open-horizon-luxury-executive-office.png',
  workplace: '/images/hero/open-horizon-corporate-reception.png',
};

const headingClass =
  'font-[family-name:var(--font-playfair)] text-[clamp(30px,3.4vw,46px)] ' +
  'font-medium leading-[1.18] tracking-[-0.035em]';

const bodyClass =
  'text-[15px] leading-[1.9] tracking-[-0.01em] md:text-[16px]';

const ease = [0.22, 1, 0.36, 1];
const SLIDE_DURATION = 7000;

const slides = [
  {
    id: 'responsible-enterprise',
    eyebrow: 'OPEN HORIZON · SUSTAINABILITY',
    line1: 'Our Commitment to',
    line2: 'a Greener Future',
    description:
      'Sustainability is integral to our enterprise philosophy, guiding responsible resource management, environmentally conscious operations and \na long-term commitment to a greener future.',
    image: images.heroOffice,
    cta: 'View Our Commitments',
    href: '#commitments',
  },
  {
    id: 'resource-responsibility',
    eyebrow: 'OPEN HORIZON · RESOURCE RESPONSIBILITY',
    line1: 'Environmental',
    line2: 'Stewardship',
    description:
      'Through mindful energy consumption, water conservation, waste reduction and digital-first practices, we seek to minimise the environmental footprint of our daily operations.',
    image: images.heroResources,
    cta: 'Explore Our Practices',
    href: '#resource-practices',
  },
  {
    id: 'responsible-growth',
    eyebrow: 'OPEN HORIZON · RESPONSIBLE GROWTH',
    line1: 'Sustainable',
    line2: 'Enterprise Culture',
    description:
      'By encouraging responsible conduct across our teams, partners and business ecosystem, we seek to contribute to lasting environmental and community well-being.',
    image: images.heroFuture,
    cta: 'Explore Our Culture',
    href: '#culture',
  },
];

const initiatives = [
  {
    icon: Building2,
    title: 'Eco-Friendly Office',
    text: 'Environmentally conscious office design, furnishings and infrastructure choices help reduce the ecological impact of our workplaces.',
  },
  {
    icon: Sun,
    title: 'Natural Light & Ventilation',
    text: 'Natural daylight, open spaces and improved airflow help reduce unnecessary reliance on artificial lighting and air conditioning.',
  },
  {
    icon: Droplets,
    title: 'Responsible Water Use',
    text: 'Water-efficient fixtures and responsible consumption habits encourage the careful use of water across our facilities.',
  },
  {
    icon: FileText,
    title: 'Minimum Paper Use',
    text: 'Digital documentation, communications and record-keeping help conserve paper and reduce avoidable material waste.',
  },
  {
    icon: Recycle,
    title: 'Zero Waste Principles',
    text: 'Waste segregation, recycling, reuse and repurposing guide our approach to reducing waste and managing materials responsibly.',
  },
  {
    icon: Leaf,
    title: 'Carbon Footprint Reduction',
    text: 'We encourage responsible energy use, waste reduction and mindful transportation choices among employees, clients and partners.',
  },
];

const culture = [
  {
    icon: Users,
    label: 'Awareness',
    title: 'Responsible Choices',
    text: 'Employees, clients and partners are encouraged to embrace environmentally responsible habits and reduce their carbon footprint over time.',
  },
  {
    icon: HeartHandshake,
    label: 'Community',
    title: 'Purpose-Led Giving',
    text: 'A portion of profits is allocated towards charitable sustainability initiatives, including cow welfare, environmental education, park maintenance and tree plantation.',
  },
  {
    icon: RefreshCw,
    label: 'Continuity',
    title: 'Continuous Improvement',
    text: 'We seek opportunities to improve our practices, strengthen environmental awareness and contribute to a more sustainable and resilient future.',
  },
];

/* =========================================================
   REUSABLE COMPONENTS
   ========================================================= */

function Reveal({ children, className = '', delay = 0, amount = 0.12 }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reduced ? 0 : 0.75,
        delay: reduced ? 0 : delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false, centered = false }) {
  return (
    <div className={`flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
      <span className={`h-px w-7 shrink-0 ${light ? 'bg-[#A4D2C5]' : 'bg-[#397666]'}`} />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.15em] ${light ? 'text-[#D5EAE4]' : 'text-[#367264]'}`}
      >
        {children}
      </span>
      {centered && (
        <span className={`h-px w-7 shrink-0 ${light ? 'bg-[#A4D2C5]' : 'bg-[#397666]'}`} />
      )}
    </div>
  );
}

function SectionTitle({ eyebrow, title, description, centered = false, light = false }) {
  return (
    <Reveal className={centered ? 'mx-auto max-w-[850px] text-center' : ''}>
      <Eyebrow light={light} centered={centered}>{eyebrow}</Eyebrow>
      <h2 className={`${headingClass} mt-5 ${light ? 'text-white' : 'text-[#17373C]'}`}>
        {title}
      </h2>
      {description && (
        <p
          className={`${bodyClass} mt-5 max-w-[700px] ${centered ? 'mx-auto' : 'text-left md:text-justify'} ${light ? 'text-white/75' : 'text-[#647579]'}`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}

function EditorialLink({ href, children, light = false }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-[54px] items-center justify-between gap-8 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0787A6] ${light ? 'bg-[#F8F7F3] text-[#173B40] hover:bg-[#C3D8C2]' : 'bg-[#0787A6] text-white hover:bg-[#176B5C]'}`}
    >
      <span>{children}</span>
      <ArrowRight size={18} strokeWidth={1.7} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
    </Link>
  );
}

/* =========================================================
   SECTION 01 — CINEMATIC HERO
   Three slides, real autoplay, unique keys and manual controls.
   ========================================================= */


   function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative isolate h-[100svh] min-h-[690px] overflow-hidden bg-[#09262F] text-white">

      {/* SINGLE BACKGROUND IMAGE */}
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
          src={images.heroOffice}
          alt="Open Horizon Sustainable Enterprise"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* ORIGINAL HOMEPAGE GRADIENT */}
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
          initial={reduced ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduced ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Eyebrow light>
            OPEN HORIZON · SUSTAINABILITY
          </Eyebrow>

          <h1 className="mt-7 font-[family-name:var(--font-playfair)] text-[clamp(30px,5.6vw,38px)] font-medium leading-[1.1] tracking-[-0.045em]">
            Our Commitment to{" "}
            <span className="text-[#C3D8C2]">
              a Greener Future
            </span>
          </h1>

          <p className="mt-7 max-w-[630px] text-[15px] leading-[1.9] text-white/85 md:text-[17px]">
            Sustainability is integral to our enterprise
            philosophy, guiding responsible resource management,
            environmentally conscious operations and a <br/>long-term
            commitment to a greener future.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">

            <EditorialLink href="#commitments">
              View Our Commitments
            </EditorialLink>

            <Link
              href="/contact"
              className="inline-flex min-h-[54px] items-center border border-white/60 px-7 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors hover:bg-white hover:text-[#17383D]"
            >
              Contact Open Horizon
            </Link>

          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 02 — SUSTAINABILITY PHILOSOPHY
   ========================================================= */

function Philosophy() {
  const principles = [
    { icon: Sun, text: 'Energy efficiency' },
    { icon: Droplets, text: 'Water conservation' },
    { icon: FileText, text: 'Paper reduction' },
    { icon: Recycle, text: 'Waste management' },
  ];

  return (
    <section className="overflow-hidden bg-[#F8F7F3] px-6 py-20 md:px-14 md:py-28" id="philosophy">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <SectionTitle
            eyebrow="OUR ENVIRONMENTAL PHILOSOPHY"
            title={<>Environmental Responsibility And Sustainable Enterprise</>}
          />
          <Reveal delay={0.12}>
            <p className={`${bodyClass} mt-6 text-left text-[#647579] md:text-justify`}>
              At Open Horizon, sustainability forms an integral part of the way we operate. Our approach is grounded in practical environmental responsibility, mindful resource utilisation and a commitment to reducing avoidable impact.
            </p>
            <p className={`${bodyClass} mt-4 text-left text-[#647579] md:text-justify`}>
              From thoughtfully designed workplaces and responsible water systems to digital documentation and disciplined waste management, environmental consideration guides everyday operational decisions across our enterprise.
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-[#D1DDD5] pt-6">
            {principles.map(({ icon: Icon, text }, index) => (
              <Reveal key={text} delay={index * 0.06} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#E6EFE9] text-[#397666]">
                  <Icon size={20} strokeWidth={1.65} />
                </span>
                <span className="text-[13px] font-semibold text-[#294F47] md:text-[14px]">{text}</span>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="relative">
          <div className="group relative aspect-[5/4] overflow-hidden rounded-[8px] bg-[#3B6248] lg:aspect-[4/3]">
            <Image
              src={images.workplace}
              alt="Contemporary corporate workplace interior"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-center motion-safe:transition-transform motion-safe:duration-1000 motion-safe:group-hover:scale-105"
            />
          </div>
          <div className="relative mx-4 -mt-10 max-w-[360px] border-l-4 border-[#A8CDBA] bg-[#3B6248] px-6 py-5 text-white shadow-[0_15px_35px_rgba(18,58,60,0.16)] md:mx-0 md:-ml-5 md:-mt-16 md:px-8">
            <Leaf size={24} strokeWidth={1.5} className="mb-3 text-[#C3D8C2]" />
            <p className="font-[family-name:var(--font-playfair)] text-[23px] leading-[1.4]">
              Sustainable workplace practices
            </p>
            <p className="mt-2 text-[13px] leading-[1.65] text-white/75">
              Resource-conscious design and everyday responsible conduct.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 03 — SIX PRACTICAL INITIATIVES
   ========================================================= */

function InitiativeCard({ item, index }) {
  const Icon = item.icon;
  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[10px] border border-[#3B6248] bg-white p-6 shadow-[0_6px_20px_rgba(18,58,49,0.045)] transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#93B9AA] hover:bg-[#FCFDFB] hover:shadow-[0_16px_34px_rgba(18,58,49,0.10)] motion-safe:transition-all motion-safe:hover:-translate-y-1 md:p-8">
        <div className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#397666] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
        <div className="flex h-[53px] w-[53px] items-center justify-center rounded-[8px] bg-[#E7F0EA] text-[#347969] transition-colors duration-300 group-hover:bg-[#3B6248] group-hover:text-white">
          <Icon size={25} strokeWidth={1.6} />
        </div>
        <h3 className="mt-5 font-[family-name:var(--font-playfair)] text-[23px] font-medium leading-[1.25] tracking-[-0.025em] text-[#17373C]">
          {item.title}
        </h3>
        <p className="mt-3 text-[14px] leading-[1.85] text-[#647579] md:text-[15px]">{item.text}</p>
      </article>
    </Reveal>
  );
}

function Initiatives() {
  return (
    <section id="commitments" className="scroll-mt-24 bg-[#F0F4EF] px-6 py-20 md:px-14 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle
          centered
          eyebrow="PRACTICAL ENVIRONMENTAL INITIATIVES"
          title="Sustainability in Daily Operations"
          description="Our commitments translate into everyday practices that conserve resources, minimise unnecessary waste and strengthen environmental responsibility throughout the organisation."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {initiatives.map((item, index) => <InitiativeCard key={item.title} item={item} index={index} />)}
        </div>
      </div>
    </section>
  );
}
function ResourcePractices() {
  const steps = [
    {
      icon: Leaf,
      title: 'Organic waste',
      note: 'Food scraps & plant matter',
    },
    {
      icon: Recycle,
      title: 'Composting',
      note: 'Organic material recovery',
    },
    {
      icon: Sprout,
      title: 'Soil enrichment',
      note: 'Nutrient-rich compost',
    },
  ];

  return (
    <section
      id="resource-practices"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#0C3037] px-6 py-20 text-white md:px-14 md:py-28"
    >

      {/* FULL SECTION BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/sustainability-leaves.png"
          alt="Lush green botanical foliage"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* SUBTLE DARK TEAL OVERLAY */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[#082C32]/55" />

      {/* MAIN SECTION CONTENT */}
      <div className="relative z-10 mx-auto max-w-[1400px]">

        {/* SECTION INTRODUCTION */}
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_0.8fr] lg:gap-20">

          <SectionTitle
            light
            eyebrow="RESPONSIBLE RESOURCE PRACTICES"
            title={
              <>
                Waste Management And
                <br />
                Circular Resource Utilisation
              </>
            }
          />

          <Reveal delay={0.1}>
            <p className={`${bodyClass} text-white/85 md:text-justify`}>
              Our resource management approach emphasises the
              reduction of landfill dependence, the recovery
              of organic material and the responsible reuse
              of resources wherever practicable.
            </p>
          </Reveal>

        </div>

        {/* BIO WASTE CONVERSION */}
        <Reveal delay={0.12} className="mt-10">

          <div className="rounded-[12px] border border-white/20 bg-[#123C41]/45 p-6 shadow-[0_10px_35px_rgba(0,0,0,0.15)] backdrop-blur-md md:p-8">

            <h3 className="font-[family-name:var(--font-playfair)] text-[24px] font-medium text-white">
              Bio Waste Conversion
            </h3>

            <div className="mt-7 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr]">

              {steps.map(({ icon: Icon, title, note }, index) => (
                <div key={title} className="contents">

                  {index > 0 && (
                    <ArrowRight
                      aria-hidden="true"
                      size={24}
                      className="mx-auto rotate-90 text-[#A4D2C5] md:rotate-0"
                    />
                  )}

                  {/* GLASS EFFECT CARD */}
                  <div className="group flex min-h-[158px] flex-col items-center justify-center rounded-[8px] border border-white/20 bg-white/[0.07] p-5 text-center transition-all duration-500 hover:border-[#A4D2C5]/70 hover:bg-white/[0.15] hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)] motion-safe:hover:-translate-y-1">

                    <Icon
                      size={33}
                      strokeWidth={1.5}
                      className="text-[#C3E2CC] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110"
                    />

                    <p className="mt-3 text-[15px] font-semibold">
                      {title}
                    </p>

                    <p className="mt-1 text-[12px] leading-[1.5] text-white/80">
                      {note}
                    </p>

                  </div>
                </div>
              ))}

            </div>

            <p className="mt-6 text-[14px] leading-[1.9] text-white/85">
              Organic waste such as food scraps and plant matter
              is directed towards composting, supporting
              nutrient-rich fertiliser and local gardening
              initiatives.
            </p>

          </div>
        </Reveal>

        {/* CIRCULAR MATERIAL USE */}
        <Reveal delay={0.2} className="mt-5">

          <article className="group grid gap-5 rounded-[12px] border border-white/20 bg-[#123C41]/40 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-500 hover:border-[#A4D2C5]/60 hover:bg-[#123C41]/60 md:grid-cols-[auto_1fr] md:items-center md:p-8">

            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#A4D2C5]/50 bg-white/[0.06] text-[#C3E2CC]">

              <RefreshCw
                size={30}
                strokeWidth={1.5}
                className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:rotate-45"
              />

            </div>

            <div>
              <h3 className="font-[family-name:var(--font-playfair)] text-[25px] font-medium text-white">
                Circular Material Use
              </h3>

              <p className="mt-2 max-w-[950px] text-[15px] leading-[1.85] text-white/85">
                We prioritise reuse, recycling and repurposing
                within material handling processes, reducing
                avoidable waste generation and reinforcing
                responsible resource utilisation across our
                daily operations.
              </p>
            </div>

          </article>
        </Reveal>

      </div>
    </section>
  );
}

/* =========================================================
   SECTION 05 — WATER & ECOSYSTEMS
   ========================================================= */

function WaterConservation() {
  const waterSteps = [
    { icon: CloudRain, title: 'Rainwater collection' },
    { icon: Droplets, title: 'Harvesting & storage' },
    { icon: Waves, title: 'Groundwater recharge' },
  ];

  return (
    <section id="water" className="scroll-mt-24 bg-[#F8F7F3] px-6 py-20 md:px-14 md:py-28">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
        <div>
          <SectionTitle
            eyebrow="WATER CONSERVATION & ECOSYSTEMS"
            title={<>Responsible Water Management And Conservation</>}
            description="Water conservation is an environmental priority as well as an operational responsibility. Our approach combines careful consumption within facilities with rainwater harvesting across properties."
          />
          <div className="mt-7 grid gap-4">
            {[
              {
                icon: Waves,
                title: 'Groundwater Recharge',
                text: 'Rainwater harvesting systems support groundwater recharge and help ease pressure on local water resources.',
              },
              {
                icon: Droplets,
                title: 'Water Conservation',
                text: 'Water-efficient fixtures and awareness of responsible consumption promote careful utilisation within our facilities.',
              },
            ].map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={0.08 * index}>
                <article className="group flex gap-4 border-b border-[#D5DFD9] pb-5 pt-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#E3EEE9] text-[#397666] transition-colors group-hover:bg-[#397666] group-hover:text-white">
                    <Icon size={23} strokeWidth={1.6} />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-[22px] font-medium text-[#17373C]">{title}</h3>
                    <p className="mt-1 text-[14px] leading-[1.8] text-[#647579]">{text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.12} className="relative">
          <div className="overflow-hidden rounded-[12px] border border-[#C8DDD4] bg-[#EAF3EE] p-7 shadow-[0_12px_35px_rgba(30,80,69,0.06)] md:p-10">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-[family-name:var(--font-playfair)] text-[28px] font-medium leading-[1.2] text-[#17373C]">
                  Rainwater Harvesting
                </h3>
              </div>
              <CloudRain size={38} strokeWidth={1.3} className="shrink-0 text-[#0787A6]" aria-hidden="true" />
            </div>

            <ol className="mt-8">
              {waterSteps.map(({ icon: Icon, title }, index) => (
                <li key={title} className="relative flex items-start gap-5 pb-7 last:pb-0">
                  {index < waterSteps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[25px] top-[52px] w-px bg-[#ACCDBD]" />}
                  <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-[#3B6248] bg-white text-[#397666]">
                    <Icon size={23} strokeWidth={1.6} />
                  </span>
                  <div className="min-w-0 flex-1 self-center rounded-[5px] border border-[#D6E3D9] bg-white px-5 py-4 transition-colors hover:border-[#3B6248]">
                    <p className="text-[15px] font-semibold text-[#294F47]">{title}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex items-start gap-3 border-t border-[#C8DDD4] pt-5">
              <CircleCheck size={19} strokeWidth={1.7} className="mt-0.5 shrink-0 text-[#397666]" />
              <p className="text-[13px] leading-[1.7] text-[#526F64]">
                Intended benefit: conserved water resources and support for local groundwater levels.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 06 — SUSTAINABLE ENTERPRISE CULTURE
   ========================================================= */

function Culture() {
  return (
    <section id="culture" className="scroll-mt-24 bg-[#F0F4EF] px-6 py-20 md:px-14 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <SectionTitle
          centered
          eyebrow="OUR CULTURE & COMMUNITY"
          title="Environmental Stewardship And Responsible Conduct"
          description="Our commitment extends beyond physical infrastructure into employee behaviour, partner awareness, charitable participation and ongoing improvement."
        />
        <div className="mt-11 grid gap-5 lg:grid-cols-3">
          {culture.map(({ icon: Icon, label, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-[#D5E1D8] bg-white p-7 shadow-[0_8px_22px_rgba(18,58,49,0.045)] transition-all duration-500 hover:border-[#3B6248] hover:shadow-[0_16px_35px_rgba(18,58,49,0.12)] motion-safe:hover:-translate-y-1 md:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B6248]">{label}</span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E7F0EA] text-[#3B6248] transition-colors group-hover:bg-[#397666] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-[26px] font-medium leading-[1.23] tracking-[-0.025em] text-[#17373C]">{title}</h3>
                <p className="mt-4 text-[15px] leading-[1.85] text-[#647579]">{text}</p>
                <span className="mt-7 h-px w-12 bg-[#90B6A5] transition-all duration-500 group-hover:w-20" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 07 — CLOSING CTA
   ========================================================= */

   function Closing() {
  return (
    <section className="relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden bg-[#F8F6F0] px-6 py-16 md:min-h-[450px] md:px-14 md:py-20">

      {/* FULL WIDTH BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/corporate-background.png"
          alt="Open Horizon sustainable corporate environment"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* ORIGINAL GOVERNMENT REGISTRATIONS GRADIENT */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(185, 218, 240, 0.48) 0%,
              rgba(215, 235, 248, 0.20) 18%,
              transparent 35%,
              transparent 65%,
              rgba(215, 235, 248, 0.20) 82%,
              rgba(185, 218, 240, 0.48) 100%
            )
          `,
        }}
      />

      {/* CENTERED CONTENT */}
      <Reveal className="relative z-10 mx-auto max-w-[1000px] text-center">

        {/* EYEBROW */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#397666]" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#397666]">
            CONNECT WITH OPEN HORIZON
          </p>

          <span className="h-px w-8 bg-[#397666]" />
        </div>

        {/* HEADING */}
        <h2 className="mt-6 font-[family-name:var(--font-playfair)] text-[clamp(32px,3.8vw,48px)] font-medium leading-[1.2] tracking-[-0.035em] text-[#15383B]">
          Partnering for a Sustainable Future
        </h2>

        {/* DESCRIPTION */}
        <p className="mx-auto mt-5 max-w-[750px] text-[15px] leading-[1.9] text-[#536B69] md:text-[17px]">
          We welcome collaboration with organisations and
          partners who share our commitment to responsible
          enterprise, environmental stewardship and
          sustainable progress.
        </p>

        {/* TRANSPARENT CTA BUTTON */}
        <div className="mt-9 flex justify-center">

          <Link
            href="/contact"
            className="group inline-flex min-h-[56px] items-center justify-center gap-10 border border-[#3B6248] bg-transparent px-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#294F47] transition-all duration-500 hover:border-[#3B6248] hover:bg-[#3B6248] hover:text-white hover:shadow-[0_8px_25px_rgba(59,98,72,0.20)]"
          >
            Connect With Us

            <ArrowRight
              size={18}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

        </div>

      </Reveal>
    </section>
  );
}

/* =========================================================
   SUSTAINABILITY PAGE
   Navbar and Footer remain in your existing layout.js.
   ========================================================= */

export default function SustainabilityPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#F8F7F3] font-[family-name:var(--font-inter)]">
      <Hero />
      <Philosophy />
      <Initiatives />
      <ResourcePractices />
      <WaterConservation />
      <Culture />
      <Closing />
    </main>
  );
}
