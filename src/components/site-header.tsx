"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./site-header.module.css";

const navigationItems = [
  { key: "work", hash: "#work" },
  { key: "services", hash: "#services" },
  { key: "about", hash: "#about" },
] as const;

const LOCALE_PREFIX = /^\/(en|ar)(?=\/|$)/;

export default function SiteHeader() {
  const t = useTranslations("navigation");
  const locale = useLocale();
  const pathname = usePathname() ?? `/${locale}`;
  const homeHref = `/${locale}`;
  const nextLocale = locale === "en" ? "ar" : "en";
  // Keep the visitor on the same page when switching language.
  const localeHref = LOCALE_PREFIX.test(pathname)
    ? pathname.replace(LOCALE_PREFIX, `/${nextLocale}`)
    : `/${nextLocale}${pathname === "/" ? "" : pathname}`;
  const isHome = pathname === homeHref || pathname === `${homeHref}/`;

  const reducedMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const previousScrollY = useRef(0);
  const hasInitializedScroll = useRef(false);
  const [isHidden, setIsHidden] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Section links must work from any page, not only from the home page.
  const sectionHref = (hash: string) => `${homeHref}${hash}`;
  const navigationHref = (key: (typeof navigationItems)[number]["key"], hash: string) =>
    key === "work"
      ? `${homeHref}/works`
      : key === "services"
        ? `${homeHref}/services`
        : key === "about"
          ? `${homeHref}/about`
          : sectionHref(hash);
  const isWorksPage = pathname.startsWith(`${homeHref}/works`);
  const isServicesPage = pathname.startsWith(`${homeHref}/services`);
  const isAboutPage = pathname.startsWith(`${homeHref}/about`);
  const isContactPage = pathname.startsWith(`${homeHref}/contact`);
  const contactHref = `${homeHref}/contact`;

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    const previous = previousScrollY.current;
    setHasScrolled(currentScrollY > 32);

    if (!hasInitializedScroll.current) {
      previousScrollY.current = currentScrollY;
      hasInitializedScroll.current = true;
      return;
    }

    if (currentScrollY < 48) {
      setIsHidden(false);
    } else if (currentScrollY > previous + 3) {
      setIsHidden(true);
      setIsMenuOpen(false);
    } else if (currentScrollY < previous - 3) {
      setIsHidden(false);
    }

    previousScrollY.current = currentScrollY;
  });

  // Publish the real header height so sections (the hero) can offset themselves with --navbar-height.
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const root = document.documentElement;
    const update = () =>
      root.style.setProperty("--navbar-height", `${el.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--navbar-height");
    };
  }, []);

  // Mobile menu: Escape (returns focus to the toggle), outside tap, and leaving the mobile breakpoint.
  useEffect(() => {
    if (!isMenuOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    }

    const mq = window.matchMedia("(min-width: 52.0625rem)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    mq.addEventListener("change", onBreakpoint);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      mq.removeEventListener("change", onBreakpoint);
    };
  }, [isMenuOpen]);

  const menuTransition = reducedMotion
    ? { duration: 0.01 }
    : { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <a className={styles.skipLink} href="#main-content">
        {t("skip")}
      </a>

      <motion.header
        ref={headerRef}
        className={`${styles.header} ${hasScrolled ? styles.scrolled : ""}`}
        initial={false}
        animate={{ y: isHidden ? "-110%" : "0%" }}
        transition={menuTransition}
        // Keyboard users must never tab into a header that is slid off-screen.
        onFocusCapture={() => setIsHidden(false)}
      >
        <div className={styles.headerInner} ref={innerRef}>
          <nav className={styles.desktopNav} aria-label={t("primary")}>
            <Link
              className={styles.navLink}
              href={homeHref}
              aria-current={isHome ? "page" : undefined}
            >
              {t("home")}
            </Link>
            {navigationItems.map(({ key, hash }) => (
              <Link
                className={styles.navLink}
                href={navigationHref(key, hash)}
                aria-current={
                  (key === "work" && isWorksPage) ||
                  (key === "services" && isServicesPage) ||
                  (key === "about" && isAboutPage)
                    ? "page"
                    : undefined
                }
                key={key}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          <Link
            className={styles.brand}
            href={homeHref}
            aria-label={t("brandHome")}
          >
            <Image
              className={styles.brandMark}
              src="/brand.webp"
              alt=""
              width={3840}
              height={2895}
              priority
            />
            <span className={styles.brandName} translate="no">
              Creative Studio
            </span>
          </Link>

          <div className={styles.headerActions}>
            <Link
              className={styles.contactLink}
              href={contactHref}
              aria-current={isContactPage ? "page" : undefined}
            >
              {t("contact")}
              <span className={styles.contactArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link
              className={styles.languageLink}
              href={localeHref}
              lang={nextLocale}
              hrefLang={nextLocale}
              aria-label={t(
                locale === "en" ? "switchToArabic" : "switchToEnglish",
              )}
            >
              {nextLocale === "ar" ? "العربية" : "English"}
            </Link>
            <button
              ref={toggleRef}
              className={styles.menuToggle}
              type="button"
              aria-label={isMenuOpen ? t("closeMenu") : t("openMenu")}
              aria-expanded={isMenuOpen}
              aria-controls={isMenuOpen ? "mobile-navigation" : undefined}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              {isMenuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.nav
              className={styles.mobileNav}
              id="mobile-navigation"
              aria-label={t("primary")}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={menuTransition}
            >
              <Link href={homeHref} onClick={() => setIsMenuOpen(false)}>
                {t("home")}
              </Link>
              {navigationItems.map(({ key, hash }) => (
                <Link
                  href={navigationHref(key, hash)}
                  key={key}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(key)}
                </Link>
              ))}
              <Link
                href={contactHref}
                aria-current={isContactPage ? "page" : undefined}
                onClick={() => setIsMenuOpen(false)}
              >
                {t("contact")}
              </Link>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Reading progress: transform-only, hidden at the top of the page. */}
        <motion.span
          className={`${styles.progress} ${hasScrolled ? styles.progressVisible : ""}`}
          style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
          aria-hidden="true"
        />
      </motion.header>
    </>
  );
}
