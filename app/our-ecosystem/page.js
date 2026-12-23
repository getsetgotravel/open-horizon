'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight, Layers3, CalendarDays, Building2,
  Heart, Music2, Camera, Aperture, Video, Monitor, Plane,
  Globe2, MapPin, Handshake, Compass, Check, ChevronDown,
} from 'lucide-react';

/* =========================================================
   EXISTING OPEN HORIZON IMAGE ASSETS
   Keep these paths consistent with your public directory.
   ========================================================= */

const images = {
  hero: '/images/hero/heroimg.png',
  magnum: '/images/hero/magnum-vertical.png',
  imagecraft: '/images/hero/Imagecraft-vertical.png',
  getsetgo: '/images/hero/getsetgo verticals.png',
  cta: '/images/hero/corporate-background-450.png',
};

const headingClass =
  'font-[family-name:var(--font-playfair)] text-[clamp(30px,3.3vw,42px)] ' +
  'font-medium leading-[1.2] tracking-[-0.035em]';

const bodyClass =
  'text-[15px] leading-[1.85] tracking-[-0.01em] md:text-[16px]';

// PRIMARY BRAND COLOURS: Ocean Blue #0E6396 · Forest Green #3B6248
const ease = [0.22, 1, 0.36, 1];

const heroVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

/* =========================================================
   BRAND PORTFOLIO — EDIT CONTENT IN THIS ARRAY
   Based on the supplied corporate profile.
   ========================================================= */

const brands = [
  {
    id: 'magnum',
    name: 'MAGNUM',
    category: 'Event Management & Production',
    tagline: 'Luxury Celebrations & Grand Experiences',
    image: images.magnum,
    imageAlt: 'MAGNUM event management and production visual',
    href: 'https://magnumevents.in/',
    icon: CalendarDays,
    overview: 'Creative event design, luxury celebrations, corporate gatherings and professionally managed live experiences.',
    title: 'Integrated Event Management & Production',
    paragraphs: [
      'MAGNUM is the event management vertical of Open Horizon, specialising in the planning, creative design, production and execution of corporate, wedding, social and hospitality events. The name reflects grandeur, distinction and scale — not simply in the size of an occasion, but in its design, detail and guest experience.',
      'Supported by an experienced execution team and an established network of fabricators, decorators, technical specialists, artists and hospitality providers, MAGNUM brings creative vision, commercial transparency and reliable coordination together through a single, professionally managed interface.',
    ],
    services: [
      {
        icon: Layers3,
        title: 'Event Design & Production',
        text: 'Creative and technical production from concept, spatial planning and venue styling to installation and on-ground execution.',
        includes: [
          'Thematic and floral décor, stage and set design',
          'Bespoke fabrication, entrance and backdrop styling',
          'Professional lighting, sound, LED walls and audio-visual production',
        ],
        detail: 'Our teams coordinate creative specialists and production partners to balance aesthetic appeal, functional design, technical feasibility and commercial requirements.',
      },
      {
        icon: Building2,
        title: 'Corporate Events & Conferences',
        text: 'Institutional experiences aligned with programme objectives, corporate identity, audience profiles and operational schedules.',
        includes: [
          'Conferences, business meetings and annual celebrations',
          'Product launches, award ceremonies and dealer or distributor meets',
          'Corporate galas, branding, delegate arrangements and venue coordination',
        ],
        detail: 'From stage design and technical production to entertainment and on-ground event management, we coordinate with corporate teams, hotels and production partners to support business communication and stakeholder engagement.',
      },
      {
        icon: Heart,
        title: 'Weddings & Social Celebrations',
        text: 'Distinctive celebrations that reflect personal preferences, cultural character, elegance and carefully managed execution.',
        includes: [
          'Weddings, receptions, engagements and milestone celebrations',
          'Venue transformations, décor, entertainment and curated bar experiences',
          'Teej and Karwa Chauth melas, Dandiya and Garba nights and traditional festivities',
        ],
        detail: 'Our teams work with host families, venues and specialists to coordinate lighting, visual presentation, performances, guest engagement and the operational details of private and large-scale cultural celebrations.',
      },
      {
        icon: Music2,
        title: 'Fashion, Entertainment & Live Experiences',
        text: 'Creative and technical coordination for high-profile fashion productions, celebrity-led events and talent-led entertainment.',
        includes: [
          'Runway showcases, backstage coordination and celebrity appearances',
          'Sufi nights, comedy shows, live concerts and musical evenings',
          'DJs, bands, anchors, artists and international speciality performance troupes',
        ],
        detail: 'Services integrate artist coordination, stage production, professional sound and lighting, photography and cinematography for corporate, hospitality, cultural and public events.',
      },
    ],
    feature: {
      icon: Handshake,
      eyebrow: 'HOSPITALITY & PRODUCTION PARTNERSHIPS',
      title: 'Strategic Hospitality Partnerships',
      text: 'Our approach to five-star hotels, luxury banquets and premium hospitality venues goes beyond event production. By aligning creative and technical expertise with hotel Sales, Banquet and Operations teams, MAGNUM supports seamless guest experiences and commercially meaningful institutional relationships.',
      points: [
        'Advance production planning, venue protocols, safety requirements and technical readiness',
        'A single accountable interface for specialist vendors, installation, dismantling and guest handling',
        'Connecting suitable corporate event requirements with partner hotels and hospitality infrastructure',
      ],
      bottom: 'Through coordinated planning and established corporate relationships, we seek to support efficient venue operations, consistent presentation and mutually beneficial long-term partnerships.',
    },
  },
  {
    id: 'imagecraft',
    name: 'ImageCraft',
    category: 'Photography & Visual Production',
    tagline: 'Framing Moments. Crafting Memories.',
    image: images.imagecraft,
    imageAlt: 'ImageCraft photography and visual production visual',
    href: 'http://imgcraft.in/',
    icon: Camera,
    overview: 'Professional photography, cinematography, advanced imaging and creative visual production for brands, institutions and events.',
    title: 'Professional Photography & Visual Production',
    paragraphs: [
      'ImageCraft is the photography and visual production vertical of Open Horizon, providing professional photography, cinematography and imaging solutions across corporate, commercial, fashion, wedding, hospitality and event segments. Guided by the belief that every photo has a story to tell, we bring together thoughtful storytelling, creative vision and technical precision.',
      'Our in-house photographers, cinematographers, editors and creative professionals work alongside an established specialist network. Supported by substantial investment in production infrastructure, ImageCraft manages assignments ranging from intimate photographic engagements to complex commercial productions and large-scale live events.',
    ],
    services: [
      {
        icon: Camera,
        title: 'Corporate, Commercial & Hospitality Visuals',
        text: 'Professional visual content aligned with corporate identity, commercial communication, brand positioning and hospitality standards.',
        includes: [
          'Corporate portraits, executive profiles and commercial campaigns',
          'Product photography, brand films and promotional visual content',
          'Architectural imagery, interiors and property showcases',
        ],
        detail: 'Creative storytelling and technically managed production support individual assignments as well as recurring marketing, communication and documentation requirements.',
      },
      {
        icon: Aperture,
        title: 'Weddings, Fashion & Celebrity Photography',
        text: 'Emotion-led imagery and cinematic storytelling that preserve the personal character and visual significance of each occasion.',
        includes: [
          'Candid and traditional wedding coverage and cinematic storytelling',
          'Fashion, editorial, portfolio and personality photography',
          'Celebrity, artist, designer and public-figure photographic assignments',
        ],
        detail: 'Our approach brings together lighting, composition and artistic direction with an understanding of the subject, atmosphere and expectations of the assignment.',
      },
      {
        icon: Video,
        title: 'Events, Cultural & Visual Documentation',
        text: 'Professional photography and cinematography that document the scale, atmosphere and important interactions of events.',
        includes: [
          'Corporate conferences, exhibitions, launches and award ceremonies',
          'Live entertainment, fashion shows, concerts and celebrity appearances',
          'Cultural, religious, spiritual and public-life engagements',
        ],
        detail: 'We recognise the significance of presence, stature and protocol in dynamic environments, working with organisers and stakeholders to preserve the authenticity and character of each occasion.',
      },
    ],
    infrastructure: {
      icon: Monitor,
      eyebrow: 'ADVANCED PRODUCTION INFRASTRUCTURE',
      title: 'Technical Capabilities & Creative Resources',
      text: 'Backed by production infrastructure representing an eight-figure investment, ImageCraft brings technical versatility and creative resources together through a single professionally coordinated production interface in Delhi NCR.',
      equipment: [
        { icon: Camera, title: 'Professional Camera Systems', text: 'High-end Sony and Canon cinema and mirrorless systems, with premium professional lenses.' },
        { icon: Compass, title: 'Aerial & FPV Imaging', text: 'Aerial cinematography, drone systems and specialist FPV production capabilities.' },
        { icon: Monitor, title: 'Post-Production Infrastructure', text: 'Professional editing resources and skilled post-production specialists.' },
        { icon: Video, title: 'Large-Format Visual Systems', text: 'Modular LED display infrastructure and cinema-focused production equipment.' },
      ],
    },
    feature: {
      icon: Handshake,
      eyebrow: 'INSTITUTIONAL PARTNERSHIPS',
      title: 'Integrated Visual Production Partnerships',
      text: 'ImageCraft supports corporate organisations, five-star hotels, event management companies and hospitality partners through an ongoing professional relationship that extends beyond individual assignments.',
      points: [
        'Recurring visual content for events, brand communication and commercial requirements',
        'Creative resource and equipment deployment aligned with client and venue requirements',
        'Advance planning, event-team coordination and disciplined post-production workflows',
      ],
      bottom: 'Experienced people, specialist equipment and established professional networks support consistent service delivery and long-term visual documentation.',
    },
  },
  {
    id: 'getsetgo',
    name: 'GetSetGo',
    category: 'Travel Advisory, Concierge & MICE',
    tagline: 'Happy Escapes, Personally Managed.',
    image: images.getsetgo,
    imageAlt: 'GetSetGo premium travel and destination experience visual',
    href: 'http://getsetgo.in/',
    icon: Plane,
    overview: 'Personalised domestic and international travel, corporate travel, MICE, luxury holidays and curated group journeys.',
    title: 'Premium Travel Advisory & Concierge Services',
    paragraphs: [
      'GetSetGo is the travel advisory and concierge vertical of Open Horizon, founded on the belief that exceptional travel is as much about the journey as the destination. Its philosophy centres on relaxed itineraries, thoughtful planning and personalised service for premium corporate clients, executive families and discerning travellers.',
      'Our domestic and international travel solutions bring together carefully selected accommodation, premium transportation and destination experiences through established travel, hospitality and destination partners. We understand each requirement, develop suitable options, coordinate confirmed arrangements and remain available to assist throughout the journey.',
    ],
    services: [
      {
        icon: Building2,
        title: 'Corporate Travel & MICE',
        text: 'Coordinated travel and Meetings, Incentives, Conferences and Exhibitions programmes across India and international destinations.',
        includes: [
          'Executive itineraries, leadership retreats and corporate offsites',
          'Incentive journeys, conferences and large corporate programmes',
          'Flights, hotels, venue sourcing, transfers, delegates and on-ground arrangements',
        ],
        detail: 'We work with corporate teams, hotels and destination partners to ensure that movements, accommodation and programme arrangements are aligned with business objectives and operational requirements.',
      },
      {
        icon: Globe2,
        title: 'FIT & Bespoke Leisure Travel',
        text: 'Customised journeys for individuals, couples and families who prefer travel designed around their interests, schedules and pace.',
        includes: [
          'Personalised domestic and international holidays',
          'Luxury escapes, family vacations and special-interest journeys',
          'Carefully selected stays, premium transport and local experiences',
        ],
        detail: 'Our Free Independent Traveller (FIT) offering balances comfort, flexibility and distinctive experiences, with an emphasis on less rushing and more meaningful travel.',
      },
      {
        icon: MapPin,
        title: 'Inbound, Series & Pilgrimage Travel',
        text: 'Thoughtfully coordinated travel for international visitors, NRI families, organised groups and spiritual journeys.',
        includes: [
          'Inbound cultural journeys and religious tours across India',
          'Series travel, organised departures and recurring group programmes',
          'Accommodation, transfers and dietary preferences, including Jain and pure vegetarian requirements',
        ],
        detail: 'International alliances and destination partners support both inbound and outbound travel, taking into consideration practical requirements and the needs of different age groups.',
      },
    ],
    feature: {
      icon: Handshake,
      eyebrow: 'PERSONALISED TRAVEL MANAGEMENT',
      title: 'Relationship-Led Travel & On-Ground Coordination',
      text: 'GetSetGo combines a detail-oriented advisory approach with established travel and destination partnerships, supporting the journey from initial requirements to confirmed arrangements and assistance throughout travel.',
      points: [
        'Understanding preferences, purpose, pace and practical travel requirements',
        'Developing options and coordinating confirmed stays, transportation and experiences',
        'Transparent communication and dependable assistance through an established partner network',
      ],
      bottom: 'Every itinerary is approached with an emphasis on comfort, convenience, practical planning and time well spent.',
    },
  },
];

const principles = [
  {
    icon: Layers3,
    title: 'Specialist Expertise',
    text: 'Distinct brand identities and dedicated professional capabilities.',
  },
  {
    icon: Handshake,
    title: 'Coordinated Delivery',
    text: 'Complementary creative, technical and operational resources.',
  },
  {
    icon: Building2,
    title: 'Institutional Relationships',
    text: 'Established industry networks and a shared commitment to professional execution.',
  },
];

/* =========================================================
   REUSABLE DESIGN COMPONENTS
   ========================================================= */

function Reveal({ children, className = '', delay = 0, direction = 'up' }) {
  const reduced = useReducedMotion();

  const offset = direction === 'left'
    ? { x: -24, y: 0 }
    : direction === 'right'
      ? { x: 24, y: 0 }
      : { x: 0, y: 28 };

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reduced ? 0 : 0.78, delay: reduced ? 0 : delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function Eyebrow({ children, light = false, centered = false }) {
  return (
    <div className={`flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] ${centered ? 'justify-center' : ''} ${light ? 'text-[#D5EAE4]' : 'text-[#3B6248]'}`}>
      <span className={`h-px w-8 shrink-0 ${light ? 'bg-[#A4D2C5]' : 'bg-[#3B6248]'}`} />
      {children}
      {centered && <span className={`h-px w-8 shrink-0 ${light ? 'bg-[#A4D2C5]' : 'bg-[#3B6248]'}`} />}
    </div>
  );
}

function ActionLink({ href, children, outline = false, light = false, external = false }) {
  const className = `group relative inline-flex min-h-[54px] max-w-full items-center justify-between gap-7 overflow-hidden px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.08em] transition-all duration-500 motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E6396] ${
    outline
      ? light
        ? 'border border-white/80 bg-transparent text-white hover:border-[#3B6248] hover:bg-[#3B6248]'
        : 'border border-[#3B6248] bg-transparent text-[#3B6248] hover:bg-[#3B6248] hover:text-white'
      : 'bg-[#0E6396] text-white hover:bg-[#3B6248] hover:shadow-[0_10px_28px_rgba(59,98,72,0.25)]'
  }`;

  const content = (
    <>
      <span>{children}</span>
      <ArrowRight size={18} strokeWidth={1.7} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
    </>
  );

  if (external) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>;
  }

  return <Link href={href} className={className}>{content}</Link>;
}

/* =========================================================
   SECTION 01 — SINGLE-IMAGE CINEMATIC HERO
   No slider, timer, dots or navigation controls.
   ========================================================= */

function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Open Horizon business ecosystem"
      className="relative isolate flex min-h-[690px] overflow-hidden bg-[#09262F] text-white md:min-h-[100svh]"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={{ scale: reduced ? 1 : 1.065 }}
        transition={{ duration: reduced ? 0 : 8, ease: 'linear' }}
      >
        <Image
          src={images.hero}
          alt="Open Horizon corporate environment"
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
      </motion.div>

      {/* Ocean-blue to forest-green cinematic gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(90deg,
            rgba(5,24,36,0.96) 0%,
            rgba(9,48,72,0.88) 25%,
            rgba(14,99,150,0.55) 50%,
            rgba(59,98,72,0.30) 75%,
            rgba(59,98,72,0.12) 100%)`,
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061D26]/60 to-transparent md:hidden" />

      <div className="relative z-10 mx-auto flex w-[90%] max-w-[1440px] flex-col justify-end pb-[95px] pt-36 md:pb-[135px] md:pt-44">
        <motion.div
          className="max-w-[900px]"
          variants={heroVariants}
          initial={reduced ? false : 'hidden'}
          animate="visible"
        >
          <motion.div variants={heroItem}>
            <Eyebrow light>OPEN HORIZON · OUR SPECIALIST VERTICALS</Eyebrow>
          </motion.div>
          <motion.h1
            variants={heroItem}
            className="mt-7 font-[family-name:var(--font-playfair)] text-[clamp(34px,4.5vw,52px)] font-medium leading-[1.12] tracking-[-0.045em]"
          >
            Our Business <span className="text-[#C3D8C2]">Ecosystem</span>
          </motion.h1>
          <motion.p variants={heroItem} className="mt-6 max-w-[670px] text-[15px] leading-[1.9] text-white/85 md:text-[17px]">
            An integrated enterprise bringing together specialist expertise in luxury events and
            hospitality, professional visual production, and bespoke travel management through a
            unified framework of creative capabilities, operational discipline and industry relationships.
          </motion.p>
          <motion.div variants={heroItem} className="mt-9 flex flex-wrap gap-3">
            <ActionLink href="#verticals">Explore Our Verticals</ActionLink>
            <ActionLink href="#integrated-approach" outline light>Our Integrated Approach</ActionLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 02 — THREE SPECIALIST BRAND CARDS
   ========================================================= */

function EcosystemOverview() {
  return (
    <section id="verticals" className="scroll-mt-24 overflow-hidden bg-[#F8F7F3] px-6 py-20 md:px-14 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mx-auto max-w-[850px] text-center">
          <Eyebrow centered>OUR BUSINESS VERTICALS</Eyebrow>
          <h2 className={`${headingClass} mt-5 text-[#15383B]`}>Specialist Brands, <span className="text-[#0E6396]">Integrated Expertise</span></h2>
          <p className={`${bodyClass} mx-auto mt-5 max-w-[740px] text-[#647579]`}>
            Each Open Horizon vertical retains its distinctive identity and specialised capabilities,
            supported by a connected enterprise framework.
          </p>
        </Reveal>

        <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {brands.map((brand, index) => (
            <Reveal key={brand.id} delay={index * 0.08} className="h-full">
              <Link
                href={`#${brand.id}`}
                aria-label={`Explore ${brand.name} capabilities`}
                className="group relative flex min-h-[415px] h-full flex-col justify-end overflow-hidden rounded-[12px] bg-[#122F36] shadow-[0_10px_30px_rgba(18,58,49,0.12)] transition-all duration-500 hover:shadow-[0_22px_45px_rgba(14,99,150,0.24)] motion-safe:hover:-translate-y-2 motion-safe:active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E6396] md:min-h-[460px]"
              >
                <Image
                  src={brand.image}
                  alt={brand.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center motion-safe:transition-transform motion-safe:duration-1000 motion-safe:group-hover:scale-[1.10]"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#041C24]/95 via-[#041C24]/65 to-[#041C24]/5" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-tr from-[#0E6396]/70 via-[#23433E]/25 to-[#3B6248]/35 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0E6396] to-[#3B6248] motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-x-100" />
                <div className="relative z-10 px-7 pb-7 pt-24 text-white motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1 md:px-8">
                  <p className="text-[10px] font-semibold uppercase leading-[1.55] tracking-[0.12em] text-[#C3E1D5]">{brand.category}</p>
                  <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-[36px] font-medium leading-[1.15] tracking-[-0.035em]">{brand.name}</h3>
                  <p className="mt-2 text-[14px] font-medium text-[#D5EAE4]">{brand.tagline}</p>
                  <p className="mt-3 text-[14px] leading-[1.75] text-white/85">{brand.overview}</p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/30 pt-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.10em]">Explore {brand.name}</span>
                    <ArrowRight size={20} strokeWidth={1.7} className="shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 03 — SHARED ENTERPRISE FRAMEWORK
   ========================================================= */

function IntegratedApproach() {
  return (
    <section id="integrated-approach" className="scroll-mt-24 border-y border-[#D9E3DD] bg-[#EDF2ED] px-6 py-16 md:px-14 md:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-center gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>THE OPEN HORIZON FRAMEWORK</Eyebrow>
            <h2 className={`${headingClass} mt-5 text-[#17373C]`}>An Integrated <span className="text-[#0E6396]">Enterprise Approach</span></h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={`${bodyClass} text-left text-[#647579] md:text-justify`}>
              Our specialist brands operate independently within their respective disciplines while
              benefiting from complementary expertise, experienced professional teams, established
              industry networks and a shared commitment to accountable enterprise operations.
            </p>
          </Reveal>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3 md:gap-6">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.06} className="h-full">
              <article className="group flex h-full gap-4 rounded-[10px] border border-[#D4E0D7] bg-white/90 p-5 shadow-[0_6px_18px_rgba(14,99,150,0.04)] transition-all duration-500 hover:border-[#0E6396]/40 hover:shadow-[0_14px_30px_rgba(14,99,150,0.10)] motion-safe:hover:-translate-y-1 md:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[6px] bg-[#E5EFF5] text-[#0E6396] transition-colors duration-300 group-hover:bg-[#3B6248] group-hover:text-white">
                  <Icon size={22} strokeWidth={1.6} className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-110" />
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-[21px] font-medium text-[#17373C]">{title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.75] text-[#647579]">{text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   BRAND SERVICE CARDS
   All core services are visible; additional details expand.
   ========================================================= */

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const reduced = useReducedMotion();
  const blue = index % 2 === 0;

  return (
    <Reveal delay={(index % 3) * 0.10} className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-[12px] border bg-white p-6 shadow-[0_6px_22px_rgba(18,58,49,0.045)] transition-all duration-500 hover:shadow-[0_18px_38px_rgba(14,99,150,0.12)] motion-safe:hover:-translate-y-1.5 md:p-7 ${expanded ? 'border-[#0E6396]/50' : 'border-[#D8E3DB] hover:border-[#3B6248]/50'}`}
      >
        <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#0E6396] to-[#3B6248] motion-safe:transition-transform motion-safe:duration-500 ${expanded ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />

        <div className={`flex h-[54px] w-[54px] items-center justify-center rounded-[8px] transition-all duration-500 group-hover:bg-[#3B6248] group-hover:text-white group-hover:shadow-[0_8px_18px_rgba(59,98,72,0.22)] ${blue ? 'bg-[#E5EFF5] text-[#0E6396]' : 'bg-[#E6EFE8] text-[#3B6248]'}`}>
          <Icon size={27} strokeWidth={1.6} className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110" />
        </div>

        <h4 className="mt-5 font-[family-name:var(--font-playfair)] text-[24px] font-medium leading-[1.25] tracking-[-0.025em] text-[#17373C] transition-colors duration-300 group-hover:text-[#0E6396]">{service.title}</h4>
        <p className="mt-3 text-[14px] leading-[1.8] text-[#647579] md:text-[15px]">{service.text}</p>

        <ul className="mt-5 space-y-3">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#3B6248]">
              <Check size={15} strokeWidth={1.9} className="mt-[3px] shrink-0 text-[#3B6248]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={() => setExpanded((value) => !value)}
            className="flex w-full items-center justify-between gap-3 border-t border-[#E0E8E2] pt-4 text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0E6396] transition-colors hover:text-[#3B6248] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E6396]"
          >
            <span>{expanded ? 'Show less' : 'More about this service'}</span>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: reduced ? 0 : 0.3 }}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${expanded ? 'bg-[#3B6248] text-white' : 'bg-[#E5EFF5] text-[#0E6396]'}`}
            >
              <ChevronDown size={17} strokeWidth={1.8} />
            </motion.span>
          </button>
          <div id={contentId} aria-hidden={!expanded}>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  key="service-detail"
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.36, ease }}
                  className="overflow-hidden"
                >
                  <p className="mt-4 rounded-[7px] border-l-2 border-[#0E6396] bg-[#F1F6F7] p-4 text-[13px] leading-[1.85] text-[#536C66]">{service.detail}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function FeaturePanel({ feature }) {
  const Icon = feature.icon;

  return (
    <Reveal className="mt-8">
      <article className="group relative isolate overflow-hidden rounded-[12px] border border-[#3B6248]/20 bg-[#17373C] p-7 text-white shadow-[0_14px_34px_rgba(18,58,49,0.11)] transition-shadow duration-500 hover:shadow-[0_20px_42px_rgba(14,99,150,0.18)] md:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#0E6396]/65 via-[#17373C] to-[#3B6248]" />
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[6px] border border-white/35 bg-white/[0.06] text-[#C3D8C2] transition-colors duration-500 group-hover:bg-[#3B6248]">
              <Icon size={25} strokeWidth={1.5} className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110" />
            </div>
            <Eyebrow light>{feature.eyebrow}</Eyebrow>
            <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-[28px] font-medium leading-[1.25] tracking-[-0.025em] md:text-[33px]">{feature.title}</h3>
            <p className="mt-4 text-[15px] leading-[1.85] text-white/85">{feature.text}</p>
          </div>
          <div className="lg:border-l lg:border-white/20 lg:pl-9">
            <ul className="space-y-4">
              {feature.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[14px] leading-[1.75] text-white/90">
                  <Check size={18} strokeWidth={1.65} aria-hidden="true" className="mt-1 shrink-0 text-[#C3D8C2]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-white/20 pt-5 text-[14px] leading-[1.85] text-white/75">{feature.bottom}</p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProductionInfrastructure({ infrastructure }) {
  return (
    <Reveal className="mt-8">
      <article className="rounded-[10px] border border-[#D4E0D7] bg-[#E8F0EB] px-6 py-7 md:p-9">
        <Eyebrow>{infrastructure.eyebrow}</Eyebrow>
        <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-[28px] font-medium tracking-[-0.025em] text-[#17373C] md:text-[33px]">{infrastructure.title}</h3>
        <p className={`${bodyClass} mt-3 max-w-[900px] text-[#5D716B]`}>{infrastructure.text}</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {infrastructure.equipment.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08} className="h-full">
              <article className="group h-full rounded-[9px] border border-[#D4E0D7] bg-white p-5 transition-all duration-500 hover:border-[#0E6396]/40 hover:shadow-[0_10px_24px_rgba(14,99,150,0.12)] motion-safe:hover:-translate-y-1">
                <div className={`flex h-11 w-11 items-center justify-center rounded-[7px] transition-colors duration-300 group-hover:bg-[#3B6248] group-hover:text-white ${index % 2 ? 'bg-[#E6EFE8] text-[#3B6248]' : 'bg-[#E5EFF5] text-[#0E6396]'}`}>
                  <Icon size={24} strokeWidth={1.6} className="motion-safe:transition-transform motion-safe:group-hover:scale-110" />
                </div>
                <h4 className="mt-4 font-[family-name:var(--font-playfair)] text-[20px] font-medium leading-[1.25] text-[#17373C]">{title}</h4>
                <p className="mt-2 text-[13px] leading-[1.75] text-[#647579]">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </article>
    </Reveal>
  );
}

/* =========================================================
   SECTIONS 04–06 — DEDICATED BRAND PORTFOLIOS
   ========================================================= */

function BrandSection({ brand, index }) {
  const Icon = brand.icon;
  const threeColumns = brand.services.length === 3;

  return (
    <section
      id={brand.id}
      className={`scroll-mt-24 overflow-hidden px-6 py-20 md:px-14 md:py-24 ${index % 2 ? 'bg-[#F0F4EF]' : 'bg-[#F8F7F3]'}`}
    >
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-8">
          <div aria-hidden="true" className="h-[3px] w-24 rounded-full bg-gradient-to-r from-[#0E6396] to-[#3B6248]" />
        </Reveal>
        {/* Editorial brand identity */}
        <div className="grid items-start gap-8 border-b border-[#D4DFD7] pb-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <Reveal direction="left">
            <Eyebrow>{brand.category}</Eyebrow>
            <div className="mt-5 flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[7px] border border-[#C4D8CD] bg-[#E5EFE8] text-[#3B6248]">
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <h2 className={`font-[family-name:var(--font-playfair)] text-[clamp(36px,5.2vw,62px)] font-medium leading-[1.1] tracking-[-0.04em] ${index % 2 ? 'text-[#3B6248]' : 'text-[#0E6396]'}`}>{brand.name}</h2>
            </div>
            <p className="mt-4 font-[family-name:var(--font-playfair)] text-[21px] italic leading-[1.4] text-[#3B6248] md:text-[25px]">{brand.tagline}</p>
            <h3 className="mt-5 text-[16px] font-medium leading-[1.6] text-[#3B6248]">{brand.title}</h3>
            <div className="mt-7">
              <ActionLink href={brand.href} external>Visit {brand.name} Website</ActionLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} direction="right">
            {brand.paragraphs.map((paragraph, i) => (
              <p key={paragraph} className={`${bodyClass} ${i ? 'mt-4' : ''} text-left text-[#647579] md:text-justify`}>{paragraph}</p>
            ))}
          </Reveal>
        </div>

        {/* Detailed capabilities */}
        <Reveal className="mt-10">
          <h3 className="font-[family-name:var(--font-playfair)] text-[30px] font-medium tracking-[-0.025em] text-[#15383B] md:text-[35px]">{brand.name} Service Portfolio</h3>
        </Reveal>
        <div className={`mt-6 grid items-stretch gap-5 md:gap-6 ${threeColumns ? 'md:grid-cols-2 xl:grid-cols-3' : 'md:grid-cols-2'}`}>
          {brand.services.map((service, i) => <ServiceCard key={service.title} service={service} index={i} />)}
        </div>

        {brand.infrastructure && <ProductionInfrastructure infrastructure={brand.infrastructure} />}
        <FeaturePanel feature={brand.feature} />
      </div>
    </section>
  );
}

/* =========================================================
   SECTION 07 — FULL-WIDTH CTA
   Same soft-blue edge treatment as Government Registrations.
   ========================================================= */

function Closing() {
  const reduced = useReducedMotion();
  return (
    <section
      className="relative isolate flex min-h-[390px] items-center justify-center overflow-hidden bg-[#F8F6F0] px-6 py-16 md:min-h-[450px] md:px-14 md:py-20"
    >
      <motion.div
        className="absolute inset-0 z-0"
        initial={false}
        whileInView={{ scale: reduced ? 1 : 1.035 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: reduced ? 0 : 5, ease: 'easeOut' }}
      >
        <Image
          src={images.cta}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background: `linear-gradient(90deg,
            rgba(185,218,240,0.48) 0%,
            rgba(215,235,248,0.20) 18%,
            transparent 35%,
            transparent 65%,
            rgba(215,235,248,0.20) 82%,
            rgba(185,218,240,0.48) 100%)`,
        }}
      />
      {/* Slight ivory veil keeps dark text readable at mobile crops. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[#F8F6F0]/25 md:bg-[#F8F6F0]/10" />

      <Reveal className="relative z-10 mx-auto max-w-[900px] text-center">
        <Eyebrow centered>CONNECT WITH OPEN HORIZON</Eyebrow>
        <h2 className={`${headingClass} mt-5 text-[#15383B]`}>Explore Opportunities Across Our Ecosystem</h2>
        <p className={`${bodyClass} mx-auto mt-5 max-w-[730px] text-[#536B69]`}>
          Connect with our enterprise to discuss event production, visual communication,
          corporate travel, bespoke experiences and institutional partnership opportunities.
        </p>
        <div className="mt-8 flex justify-center">
          <ActionLink href="/contact" outline>Connect With Us</ActionLink>
        </div>
      </Reveal>
    </section>
  );
}

/* =========================================================
   OUR ECOSYSTEM PAGE
   Place at app/our-ecosystem/page.js.
   Existing layout.js continues to provide navbar and footer.
   ========================================================= */

export default function OurEcosystemPage() {
  return (
    <main className="w-full overflow-x-hidden bg-[#F8F7F3] font-[family-name:var(--font-inter)]">
      <style jsx global>{`
        @media (prefers-reduced-motion: no-preference) {
          html { scroll-behavior: smooth; }
        }
      `}</style>
      <Hero />
      <EcosystemOverview />
      <IntegratedApproach />
      {brands.map((brand, index) => <BrandSection key={brand.id} brand={brand} index={index} />)}
      <Closing />
    </main>
  );
}
