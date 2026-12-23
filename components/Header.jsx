'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';

/* =====================================
   NAVIGATION LINKS
   ===================================== */

const menuLinks = [
  { label: 'Home', href: '/' },
  { label: 'Who We Are', href: '/who-we-are' },
  {
    label: 'Our Ecosystem',
    href: '/our-ecosystem',
    children: [
      {
        label: 'MAGNUM',
        href: 'https://magnumevents.in/',
        external: true,
      },
      {
        label: 'GetSetGo',
        href: 'https://getsetgo.in/',
        external: true,
      },
      {
        label: 'ImageCraft',
        href: '/imagecraft',
      },
    ],
  },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Our Team', href: '/our-team' },
  {
    label: 'Experience & Associations',
    href: '/experience',
  },
  { label: 'Contact Us', href: '/contact' },
];

/* =====================================
   MENU TYPOGRAPHY
   ===================================== */

const menuFont =
  'font-[family-name:var(--font-inter)] text-[14px] font-medium uppercase leading-[1.5] tracking-[0.04em]';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [ecosystemOpen, setEcosystemOpen] = useState(false);

  const pathname = usePathname();

  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);

  /* ACTIVE PAGE CHECK */

  const isActive = (href) => {
    if (!href || /^https?:\/\//i.test(href)) {
      return false;
    }

    return href === '/'
      ? pathname === '/'
      : pathname === href ||
          pathname.startsWith(`${href}/`);
  };

  const ecosystemActive =
    isActive('/our-ecosystem') ||
    menuLinks
      .find((item) => item.children)
      .children.some(
        (child) => !child.external && isActive(child.href)
      );

  /* =====================================
     HEADER SCROLL BEHAVIOUR
     ===================================== */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 45);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener('scroll', handleScroll);
  }, []);

  /* CLOSE MENU ON PAGE CHANGE */

  useEffect(() => {
    setOpen(false);
    setEcosystemOpen(false);
  }, [pathname]);

  /* BODY SCROLL LOCK & KEYBOARD ACCESSIBILITY */

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setEcosystemOpen(false);
      }

      if (e.key === 'Tab') {
        const elements = panelRef.current?.querySelectorAll(
          'a[href], button:not([disabled])'
        );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (
          !e.shiftKey &&
          document.activeElement === last
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  const solidHeader = scrolled;

  const closeMenu = () => {
    setOpen(false);
    setEcosystemOpen(false);
  };

  const openMenu = () => {
    setEcosystemOpen(ecosystemActive);
    setOpen(true);
  };

  /* =====================================
     ANIMATED UNDERLINE
     ===================================== */

  const underlineStyle = (active) =>
    `relative inline-block
    after:absolute after:bottom-[-4px] after:left-0
    after:h-px after:w-full after:origin-left
    after:bg-current after:transition-transform
    after:duration-300 after:ease-out
    ${
      active
        ? 'after:scale-x-100'
        : 'after:scale-x-0 group-hover:after:scale-x-100 group-focus-visible:after:scale-x-100'
    }`;

  return (
    <>
      {/* =====================================
          MAIN HEADER
          ===================================== */}

      <header
        className={`fixed inset-x-0 top-0 z-[100]
          transition-all duration-500 ${
            solidHeader
              ? 'border-b border-[#DFE6E0]/80 bg-[#F8F7F3]/95 shadow-[0_5px_35px_rgba(0,0,0,0.05)] backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent'
          }`}
      >
        <div
          className="mx-auto flex h-[76px] w-[90%]
            max-w-[1500px] items-center justify-between
            md:h-[92px]"
        >

          {/* LOGO */}

          <Link
            href="/"
            aria-label="Open Horizon Home"
            onClick={closeMenu}
            className="relative flex h-[60px] w-[180px]
              shrink-0 items-center sm:w-[220px]
              md:h-[78px] md:w-[250px]"
          >
            <span
              className={`absolute left-0 top-0 h-full
                bg-white transition-all duration-500 ${
                  solidHeader
                    ? 'w-0'
                    : 'w-[180px] md:w-[235px]'
                }`}
            />

            <Image
              src="/logos/open-horizon-logo.png"
              alt="Open Horizon"
              fill
              priority
              sizes="(max-width: 640px) 180px, (max-width: 768px) 220px, 250px"
              className="object-contain object-left"
            />
          </Link>

          {/* MENU BUTTON */}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={openMenu}
            aria-label="Open site navigation"
            aria-expanded={open}
            aria-controls="open-horizon-menu"
            className={`group flex items-center gap-3
              border-0 bg-transparent p-2
              transition-colors duration-300
              md:gap-5 md:p-3 ${
                solidHeader
                  ? 'text-[#163D3C]'
                  : 'text-white'
              }`}
          >
            <span
              className="font-[family-name:var(--font-inter)]
                text-[14px] font-semibold uppercase
                tracking-[0.2em]"
            >
              MENU
            </span>

            <span className="flex w-[28px] flex-col items-end gap-[6px]">

              <span className="h-[1.5px] w-[28px] bg-current transition-all duration-300 group-hover:w-[19px]" />

              <span className="h-[1.5px] w-[19px] bg-current transition-all duration-300 group-hover:w-[28px]" />

              <span className="h-[1.5px] w-[24px] bg-current transition-all duration-300 group-hover:w-[15px]" />

            </span>
          </button>
        </div>
      </header>

      {/* =====================================
          MENU OVERLAY
          ===================================== */}

      <AnimatePresence>
        {open && (
          <motion.div
            id="open-horizon-menu"
            className="fixed inset-0 z-[200]"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >

            {/* DARK BACKDROP */}

            <button
              type="button"
              tabIndex={-1}
              aria-label="Close menu backdrop"
              onClick={closeMenu}
              className="absolute inset-0 bg-[#061D23]/65
                backdrop-blur-[2px]"
            />

            {/* VERTICAL MENU PANEL */}

            <motion.aside
              ref={panelRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute right-0 top-0 flex
                h-[100dvh] w-full flex-col overflow-hidden
                bg-[#F8F7F3] shadow-2xl
                sm:max-w-[460px]
                font-[family-name:var(--font-inter)]"
            >

              {/* COMPACT MENU HEADER */}

              <div
                className="flex shrink-0 items-center
                  justify-between border-b border-[#D9E2DB]
                  px-7 py-3 sm:px-10"
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation"
                  className="flex h-9 w-9 items-center
                    justify-center rounded-full
                    border border-[#CBD9D0] text-[#1C463C]
                    transition-all duration-300
                    hover:bg-[#1C463C] hover:text-white"
                >
                  <X size={19} strokeWidth={1.5} />
                </button>
              </div>

              {/* =====================================
                  COMPACT NAVIGATION CONTENT
                  ===================================== */}

              <div
                className="flex min-h-0 flex-1 flex-col
                  overflow-y-auto overscroll-contain
                  px-8 py-3 sm:px-12 sm:py-4"
              >

                <nav aria-label="Main navigation">

                  <ul className="flex flex-col gap-0">

                    {menuLinks.map((item, index) => (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.08 + index * 0.04,
                        }}
                        onPointerEnter={(e) => {
                          if (
                            item.children &&
                            e.pointerType === 'mouse' &&
                            window.matchMedia('(hover: hover)').matches
                          ) {
                            setEcosystemOpen(true);
                          }
                        }}
                        onPointerLeave={(e) => {
                          if (
                            item.children &&
                            e.pointerType === 'mouse' &&
                            !e.currentTarget.contains(
                              document.activeElement
                            )
                          ) {
                            setEcosystemOpen(false);
                          }
                        }}
                      >

                        {item.children ? (
                          <>

                            {/* OUR ECOSYSTEM PARENT */}

                            <div className="flex w-full items-center justify-between gap-3">

                              <Link
                                href={item.href}
                                onClick={closeMenu}
                                aria-current={
                                  isActive(item.href)
                                    ? 'page'
                                    : undefined
                                }
                                className={`group min-w-0 flex-1
                                  py-[6px] text-left
                                  transition-colors duration-300
                                  hover:text-[#1686A0] ${
                                    ecosystemActive || ecosystemOpen
                                      ? 'text-[#1686A0]'
                                      : 'text-[#15353C]'
                                  }`}
                              >
                                <span
                                  className={`${underlineStyle(
                                    ecosystemActive || ecosystemOpen
                                  )} ${menuFont}`}
                                >
                                  {item.label}
                                </span>
                              </Link>

                              {/* SEPARATE DROPDOWN BUTTON */}

                              <button
                                type="button"
                                aria-label={
                                  ecosystemOpen
                                    ? 'Close Our Ecosystem submenu'
                                    : 'Open Our Ecosystem submenu'
                                }
                                aria-expanded={ecosystemOpen}
                                aria-controls="ecosystem-submenu"
                                onClick={() =>
                                  setEcosystemOpen((prev) => !prev)
                                }
                                className={`flex h-8 w-8 shrink-0
                                  items-center justify-center
                                  transition-colors duration-300
                                  hover:text-[#1686A0] ${
                                    ecosystemActive || ecosystemOpen
                                      ? 'text-[#1686A0]'
                                      : 'text-[#15353C]'
                                  }`}
                              >
                                <ChevronDown
                                  size={16}
                                  strokeWidth={1.5}
                                  className={`shrink-0
                                    transition-transform duration-300 ${
                                      ecosystemOpen
                                        ? 'rotate-180'
                                        : ''
                                    }`}
                                />
                              </button>

                            </div>

                            {/* ECOSYSTEM SUBMENU */}

                            <AnimatePresence initial={false}>
                              {ecosystemOpen && (
                                <motion.div
                                  id="ecosystem-submenu"
                                  initial={{
                                    height: 0,
                                    opacity: 0,
                                  }}
                                  animate={{
                                    height: 'auto',
                                    opacity: 1,
                                  }}
                                  exit={{
                                    height: 0,
                                    opacity: 0,
                                  }}
                                  transition={{
                                    duration: 0.3,
                                    ease: 'easeInOut',
                                  }}
                                  className="overflow-hidden"
                                >
                                  <ul
                                    className="ml-1 mt-1 mb-2
                                      flex flex-col gap-0
                                      border-l border-[#C9DCD7]
                                      pl-5"
                                  >

                                    {item.children.map((child) => (
                                      <li key={child.href}>

                                        <Link
                                          href={child.href}

                                          /* EXTERNAL WEBSITE NEW TAB */

                                          target={
                                            child.external
                                              ? '_blank'
                                              : undefined
                                          }
                                          rel={
                                            child.external
                                              ? 'noopener noreferrer'
                                              : undefined
                                          }

                                          onClick={closeMenu}

                                          aria-current={
                                            !child.external &&
                                            isActive(child.href)
                                              ? 'page'
                                              : undefined
                                          }

                                          className={`group block py-[5px]
                                            transition-colors duration-300
                                            hover:text-[#1686A0] ${
                                              isActive(child.href)
                                                ? 'text-[#1686A0]'
                                                : 'text-[#45635F]'
                                            }`}
                                        >
                                          <span
                                            className={`${underlineStyle(
                                              isActive(child.href)
                                            )} ${menuFont}`}
                                          >
                                            {child.label}
                                          </span>
                                        </Link>

                                      </li>
                                    ))}

                                  </ul>
                                </motion.div>
                              )}
                            </AnimatePresence>

                          </>
                        ) : (

                          /* REGULAR NAVIGATION LINKS */

                          <Link
                            href={item.href}
                            onClick={closeMenu}
                            aria-current={
                              isActive(item.href)
                                ? 'page'
                                : undefined
                            }
                            className={`group block py-[6px]
                              transition-colors duration-300
                              hover:text-[#1686A0] ${
                                isActive(item.href)
                                  ? 'text-[#1686A0]'
                                  : 'text-[#15353C]'
                              }`}
                          >
                            <span
                              className={`${underlineStyle(
                                isActive(item.href)
                              )} ${menuFont}`}
                            >
                              {item.label}
                            </span>
                          </Link>

                        )}

                      </motion.li>
                    ))}

                  </ul>
                </nav>

                {/* MINIMAL MENU FOOTER */}

               
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}