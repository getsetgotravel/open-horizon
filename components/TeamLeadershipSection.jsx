'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

const leadershipProfiles = [
  {
    name: 'Subhash Aggarwal',
    designation: 'Founder & Director',
    expertise: 'Investment · Risk Management · Strategic Perspective',
    experience: '20+ Years Experience',
    image: '/images/hero/subhash.jpeg',
    bio:'Subhash Aggarwal is an established name in Delhi’s investment and political circles, well known for his strong professional network. Known for his patience, analytical approach and meticulous attention to detail, his 20+ years of experience in equity markets as technical analyst and in risk management brings a disciplined, value-conscious perspective to event planning and execution, with a focus on efficient resource utilisation and maximising value for every rupee spent.',
  },
  
  {
    name: 'Ashish Gupta',
    designation: 'Founder & Director',
    expertise: 'Stakeholder Engagement · Grassroots Connect · IP Consultancy',
    experience: '20+ Years Professional Experience',
    image: '/images/hero/ashish-gupta.png',
    bio: 'Ashish Gupta is a known name in Delhi’s political circles. He currently serves as a Mandal Adhyaksh and is known for his strong grassroots engagement excellent people people connect, and commitment to public service. With over 20 years of professional experience in intellectual property rights consultancy, he brings a mature understanding of stakeholder relationships, client requirements and professional coordination. His extensive network, grounded approach helps us build relationships and manage engagements effectively',
  },

  {
    name: 'Pawan Khanna',
    designation: 'Founder & President',
    expertise: 'Photography · Creative Direction · Events & Entertainment',
    experience: '25+ Years Experience',
    image: '/images/hero/pawan-khanna.png',
    bio:'Affectionately known as Guruji and admired for his candid photography, Pawan Khanna is an artist at heart. He has 25+ years of experience in photography and the events and entertainment industry and a strong presence among Bollywood  celebrities  and prominent industry personalities. He brings creativity, technical expertise and a distinctive artistic perspective to every assignment. His experience and industry relationships make him a valuable asset to our creative team.',
  },
];

const coreProfiles = [
  {
    name: 'Deepak Mathpal',
    designation: 'Head of Sales',
    expertise: 'Hospitality · Venue Knowledge · Business Development',
    image: '/images/hero/deepak-mathpal.png',
    bio:
      'Deepak is an experienced hotelier and brings an in-depth understanding of hotel properties, banquet facilities, service standards and commercial operations. Highly energetic and driven, his vast property knowledge and deep understanding of hotel operations enable us to align event opportunities with venue capabilities, facilitate effective coordination and support smooth execution. Over the years, he has built strong relationships across the hospitality industry. His role in business development focuses on creating mutually beneficial engagements and long-term associations with hotel partners and clients while serving as a vital link between them.',
  },
  {
    name: 'Twinkle Saxena',
    designation: 'Creative Head',
    expertise: 'Creative Concepts · IT · Technology & Execution',
    image: '/images/hero/twinkle-saxena.png',
    bio:
      'Twinkle is our lead theme artist, passionate about bringing imagination to reality. With a strong background in IT, she combines creative vision with technical expertise to transform concepts into visually engaging and well-structured experiences. Highly tech-savvy and always ahead of industry trends, she bridges the gap between design and execution. Beyond her creative role, she ensures that advanced technology serves as the backbone for our smooth, day-to-day operations. Her ability to combine creative thinking with practical, technical execution makes her an integral asset to our team.',
  },
];

function Reveal({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease }}>
      {children}
    </motion.div>
  );
}

function Portrait({ person, core = false }) {
  return (
    <div className={`relative overflow-hidden bg-[#E8EAE5] ${core ? 'aspect-[4/5]' : 'w-full aspect-[5/4]'}`}>
      <Image src={person.image} alt={person.name} fill
        sizes={core ? '(max-width: 640px) 100vw, 220px' : '(max-width: 767px) calc(100vw - 48px), (max-width: 1512px) 40vw, 560px'}
        className="object-cover object-[center_22%] transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0E6396] to-[#3B6248] transition-transform duration-500 group-hover:scale-x-100 motion-reduce:transition-none" />
    </div>
  );
}

function Details({ person, founder = false }) {
  return (
    <>
      <h3 className={`font-[family-name:var(--font-playfair)] ${founder ? 'text-[30px]' : 'text-[clamp(23px,2.3vw,30px)]'} font-medium leading-tight tracking-tight text-[#17373C]`}>{person.name}</h3>
      <p className="mt-1 text-[13px] font-semibold text-[#3B6248]">{person.designation}</p>
      {person.experience && <p className="mt-2 text-[12px] font-semibold text-[#0E6396]">{person.experience}</p>}
      <p className="mt-3 text-[12px] font-medium leading-[1.65] text-[#3B6248]">{person.expertise}</p>
    </>
  );
}
function Biography({ person }) {
  return <p className="text-[15px] text-left md:text-justify leading-[1.75] text-[#52666B]">{person.bio}</p>;
}

function Founder({ person, index }) {
  const reverse = index % 2 === 1;
  return (
    <div className={`${reverse ? 'bg-white' : 'bg-[#F8F7F3]'} px-6 py-7 md:px-14 md:py-10`}>
      <Reveal delay={0.08} className="mx-auto max-w-[1400px]">
      <article className={`group grid w-full items-center gap-5 md:gap-8 ${reverse ? 'md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : 'md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]'}`}>
        <div className={`min-w-0 w-full ${reverse ? 'md:order-2' : 'md:order-1'}`}>
          <Portrait person={person} />
        </div>
        <div className={`min-w-0 w-full ${reverse ? 'md:order-1' : 'md:order-2'}`}>
          <div className="mb-4 h-[2px] w-10 bg-gradient-to-r from-[#0E6396] to-[#3B6248]" />
          <Details person={person} founder />
          <div className="mt-4">
            <p className="w-full text-left md:text-justify text-[15px] leading-[1.85] text-[#52666B] md:text-[16px]">{person.bio}</p>
          </div>
        </div>
      </article>
      </Reveal>
    </div>
  );
}

function CoreMember({ person, index }) {
  return (
    <Reveal delay={index * 0.1}>
      <article className="group grid items-start gap-4 sm:grid-cols-[minmax(120px,0.42fr)_1fr] sm:gap-5">
        <Portrait person={person} core />
        <div>
          <Details person={person} />
          <div className="mt-3"><Biography person={person} /></div>
        </div>
      </article>
    </Reveal>
  );
}

function SectionIntro({ label, title, children, founder = false }) {
  return (
    <Reveal>
      <div className="grid items-start gap-4 border-b border-[#D4DED8] pb-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
        <div>
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#3B6248]"><span className="h-px w-7 bg-[#0E6396]" />{label}</p>
          <h2 className={`mt-2 font-[family-name:var(--font-playfair)] text-[30px] font-medium leading-[1.15] tracking-tight text-[#17373C]`}>{title}</h2>
        </div>
        <p className={`text-[15px] leading-[1.75] text-[#52666B] ${founder ? 'w-full' : 'max-w-[620px]'}`}>{children}</p>
      </div>
    </Reveal>
  );
}

export default function TeamLeadershipSection() {
  return (
    <div className="bg-[#F8F7F3]">
      <section id="leadership" className="scroll-mt-24 bg-[#F8F7F3]">
        <div className="px-6 pt-12 md:px-14 md:pt-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionIntro founder label="Our Leadership" title="Experience. Perspective. Relationships.">
            Our founders bring together diverse professional backgrounds, extensive industry relationships and decades of experience, creating a foundation of thoughtful leadership and dependable execution.
          </SectionIntro>
        </div>
        </div>
        <div className="mt-2 w-full">
          {leadershipProfiles.map((person, index) => <Founder key={person.name} person={person} index={index} />)}
        </div>
      </section>
      <section id="core-team" className="scroll-mt-24 bg-white px-6 py-12 md:px-14 md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionIntro label="Our Core Team" title="Specialists Who Bring Ideas to Life.">
            A team combining creative vision, hospitality expertise, technology and commercial understanding to bring every experience together with precision.
          </SectionIntro>
          <div className="mt-6 grid gap-8 xl:grid-cols-2 xl:gap-10">
            {coreProfiles.map((person, index) => <CoreMember key={person.name} person={person} index={index} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
