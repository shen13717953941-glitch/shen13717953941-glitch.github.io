import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Crosshair from '../components/Crosshair';
import TextType from '../components/Title_Text_Type';
// import FloatingLines from '../components/Floating_Line';

export default function Home() {
  const navigate = useNavigate();
  const geoBgRef = useRef(null);
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const bg = geoBgRef.current;
      if (!bg) return;
      const x = (e.clientX / window.innerWidth) * 10;
      const y = (e.clientY / window.innerHeight) * 10;
      bg.style.transform = `translate(${x}px, ${y}px) scale(1.05)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <main ref={heroRef} className="relative h-screen w-full flex flex-col justify-center items-start px-margin max-w-content mx-auto overflow-hidden">
      <Crosshair containerRef={heroRef} color="#dfb7ff" targeted />
      {/* Abstract geometric background */}
      <div className="absolute right-0 top-0 h-full w-full md:w-2/3 -z-10 opacity-40 md:opacity-100 pointer-events-none">
        <div ref={geoBgRef} className="w-full h-full geometric-bg transition-transform duration-75 ease-out" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      </div>

      {/* Floating lines — uncomment after Floating_Line.jsx has component code
      <div className="absolute right-0 top-0 h-full w-full md:w-2/3 -z-10 opacity-40 md:opacity-100">
        <div style={{ width: '100%', height: '100%', position: 'relative' }}>
          <FloatingLines
            enabledWaves={['top', 'middle', 'bottom']}
            lineCount={8}
            lineDistance={8}
            bendRadius={8}
            bendStrength={-2}
            interactive
            parallax
            animationSpeed={1}
            gradientStart="#e945f5"
            gradientMid="#6f6f6f"
            gradientEnd="#6a6a6a"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none" />
      </div>
      */}

      {/* Decorative grid lines */}
      <div className="absolute top-0 right-1/4 h-full w-px bg-outline-variant opacity-10 hidden md:block pointer-events-none" />
      <div className="absolute top-0 right-2/4 h-full w-px bg-outline-variant opacity-10 hidden md:block pointer-events-none" />

      {/* Hero content */}
      <section className="max-w-3xl space-y-lg">
        {/* Label + Name */}
        <div className="space-y-xs">
          <p className="fade-in fade-in-delay-1 font-body text-label-caps text-tertiary tracking-widest uppercase">
            DESIGNER &amp; DEVELOPER
          </p>
          <h1 className="fade-in fade-in-delay-1 font-headline text-display leading-none tracking-tighter">
            <TextType
              as="span"
              text={['Hi, HERE IS EVAN', 'Have a good day']}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor
              cursorCharacter="_"
              deletingSpeed={50}
              cursorBlinkDuration={0.5}
            />
          </h1>
        </div>

        {/* Tagline */}
        <p className="fade-in fade-in-delay-2 font-body text-body-lg text-on-surface-variant max-w-xl">
          Crafting high-fidelity digital interfaces through strict minimalism and
          architectural precision. Focused on technical mastery and
          uncompromising aesthetics.
        </p>

        {/* CTA */}
        <div className="fade-in fade-in-delay-3 pt-md">
          <button
            onClick={() => navigate('/works')}
            className="inline-flex items-center group"
          >
            <div className="px-xl py-md border border-outline-variant text-on-background font-body text-label-caps tracking-widest transition-all duration-300 group-hover:bg-primary-container group-hover:text-on-primary-container group-hover:border-primary-container">
              VIEW WORKS
            </div>
            <div className="px-md py-md border-y border-r border-outline-variant transition-all duration-300 group-hover:border-primary-container group-hover:bg-primary-container group-hover:text-on-primary-container">
              <span className="material-symbols-outlined align-middle">arrow_forward</span>
            </div>
          </button>
        </div>
      </section>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-margin flex items-center gap-md fade-in fade-in-delay-4">
        <div className="w-8 h-px bg-outline-variant" />
        <span className="font-body text-label-caps text-on-surface-variant animate-pulse tracking-widest uppercase">
          SCROLL TO EXPLORE
        </span>
        <span className="material-symbols-outlined text-on-surface-variant text-sm animate-bounce">
          expand_more
        </span>
      </div>
    </main>
  );
}
