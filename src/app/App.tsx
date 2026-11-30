import { useState, useEffect, useRef } from "react";
import Lenis from "lenis";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { SkillsSection } from "./components/SkillsSection";
import { EducationSection } from "./components/EducationSection";
import { ExpertiseSection } from "./components/ExpertiseSection";
import { FooterSection } from "./components/FooterSection";

function ResumeContent() {
  const { language } = useLanguage();

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return true;
  });

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [cursorVariant, setCursorVariant] = useState<"default" | "interactive">("default");

  const [reduceMotion, setReduceMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let rafId = 0;
    const ease = 0.16;

    const handleMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    const handleOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      setCursorVariant(el.closest("a, button, [role='button']") ? "interactive" : "default");
    };

    const tick = () => {
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      const pos = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      if (ringRef.current) ringRef.current.style.transform = pos;
      if (dotRef.current) dotRef.current.style.transform = pos;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseover", handleOver);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      lerp: 0.08,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a[href^='#']");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      let targetId = href.substring(1);
      if (targetId === "about") targetId = "hero";

      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      e.preventDefault();

      const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - 64;
      lenis.scrollTo(offsetPosition, { duration: 1.2 });
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.04 }
    );
    targets.forEach((el) => io.observe(el));

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 150);

    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [language]);

  return (
    <div
      className={`min-h-screen flex flex-col overflow-x-hidden transition-colors duration-500 ${
        isDarkMode ? "bg-background text-foreground" : "bg-white text-black"
      }`}
    >
      {/* Skip to Main Content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-[300] focus:px-6 focus:py-3 focus:bg-foreground focus:text-background top-0 left-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground transition-all rounded-br-lg"
      >
        {language === "en" ? "Skip to main content" : "მთავარ კონტენტზე გადასვლა"}
      </a>

      {/* Custom Cursor */}
      {!reduceMotion && (
        <>
          <div
            ref={ringRef}
            aria-hidden="true"
            className="fixed pointer-events-none z-[200] rounded-full hidden md:block transition-[width,height,background-color,border-color] duration-300 ease-out"
            style={{
              left: 0,
              top: 0,
              width: cursorVariant === "interactive" ? 44 : 20,
              height: cursorVariant === "interactive" ? 44 : 20,
              border: isDarkMode ? "1px solid rgba(255, 255, 255, 0.75)" : "1px solid rgba(0, 0, 0, 0.75)",
              background:
                cursorVariant === "interactive"
                  ? isDarkMode
                    ? "rgba(255,255,255,0.12)"
                    : "rgba(0,0,0,0.06)"
                  : "transparent",
            }}
          />
          <div
            ref={dotRef}
            aria-hidden="true"
            className="fixed pointer-events-none z-[201] rounded-full hidden md:block transition-opacity duration-200"
            style={{
              left: 0,
              top: 0,
              width: 4,
              height: 4,
              background: isDarkMode ? "#ffffff" : "#000000",
              opacity: cursorVariant === "interactive" ? 0 : 1,
            }}
          />
        </>
      )}


      <Header
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection isDarkMode={isDarkMode} />
        <EducationSection />
        <ExpertiseSection />
      </main>

      <FooterSection />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <ResumeContent />
    </LanguageProvider>
  );
}
