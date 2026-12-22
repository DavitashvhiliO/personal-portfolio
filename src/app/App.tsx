import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'motion/react';
import glowPurple from '@/assets/img/glow-purple.webp';
import glowGreen from '@/assets/img/glow-green.webp';
import { PreferencesProvider } from './preferences';
import { SmoothScroll, useActiveSection } from './motion';
import { FloatingNav, Header, SECTIONS } from './components/Header';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { Contact, Footer } from './components/ContactFooter';
import { SideSheet } from './components/SideSheet';

/** Brand-shaped glows from the design, drifting with scroll. */
function Glows() {
  // Pre-rendered, pre-rotated low-res bitmaps: no SVG blur filter and no
  // scroll-linked transforms, so scrolling never has to repaint them.
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity: 'var(--decor-glow-opacity)' }}>
      <motion.img
        src={glowPurple}
        alt=""
        decoding="async"
        className="absolute left-1/2 top-[-485px] h-[1300px] w-[1300px] max-w-none -translate-x-1/2 md:top-[-740px] md:h-[2429px] md:w-[2429px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <img
        src={glowGreen}
        alt=""
        decoding="async"
        loading="lazy"
        className="absolute left-[-35%] top-[2400px] h-[2000px] w-[2000px] max-w-none md:left-[-385px] md:top-[2238px] md:h-[3650px] md:w-[3650px]"
      />
    </div>
  );
}

function Page() {
  const active = useActiveSection(SECTIONS);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 80);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-canvas text-fg transition-colors duration-500">
      <Glows />
      <Header active={active} />
      <main id="main" tabIndex={-1} className="relative outline-none">
        <Hero />
        <SelectedWork />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingNav active={active} visible={scrolled} />
      <SideSheet />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PreferencesProvider>
        <SmoothScroll>
          <Page />
        </SmoothScroll>
      </PreferencesProvider>
    </MotionConfig>
  );
}
