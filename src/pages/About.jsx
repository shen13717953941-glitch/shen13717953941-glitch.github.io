import { useReveal } from '../hooks/useReveal';

function RevealSection({ children, className = '', delay = 0 }) {
  const ref = useReveal(0.1);
  return (
    <section
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </section>
  );
}

const FACTS = [
  { label: 'LOCATION',      value: 'BERLIN, GERMANY' },
  { label: 'EDUCATION',     value: 'MFA INTERACTION DESIGN, BAUHAUS' },
  { label: 'CURRENT FOCUS', value: 'DESIGN SYSTEMS & WEBGL' },
];

const SKILLS = [
  'Typography',
  'Interface Design',
  'System Architecture',
  'React / TypeScript',
  'User Research',
  '3D Modeling',
];

export default function About() {
  return (
    <main className="mt-xxl mb-xxl px-margin max-w-content mx-auto">
      {/* Initials header */}
      <RevealSection className="mb-xl pt-xl">
        <div className="flex items-center gap-lg">
          <div className="w-32 h-32 bg-primary-container flex items-center justify-center border border-outline-variant flex-shrink-0">
            <span className="font-headline text-[32px] font-bold text-on-primary-container">
              JD
            </span>
          </div>
          <div>
            <h1 className="font-headline text-headline-lg mb-xs">Evan Shen</h1>
            <p className="font-body text-label-caps text-primary tracking-widest uppercase">
              PRODUCT MANAGER
            </p>
          </div>
        </div>
      </RevealSection>

      {/* Bio grid */}
      <RevealSection
        className="grid grid-cols-1 md:grid-cols-12 gap-y-lg border-t border-outline-variant pt-lg"
        delay={100}
      >
        {/* Left */}
        <div className="md:col-span-4">
          <p className="font-body text-label-caps text-on-surface-variant mb-sm tracking-widest uppercase">
            01 / PERSPECTIVE
          </p>
          <h2 className="font-headline text-headline-md leading-tight">
            Digital craftsmanship through technical precision.
          </h2>
        </div>
        {/* Right */}
        <div className="md:col-span-7 md:col-start-6 space-y-md">
          <p className="font-body text-body-lg text-on-surface">
            I specialize in creating systems that bridge the gap between
            high-level conceptual strategy and functional engineering. My
            approach is rooted in the belief that great design is
            invisible—it should facilitate intent without friction, governed
            by mathematical harmony and editorial clarity.
          </p>
          <p className="font-body text-body-md text-on-surface-variant">
            With over a decade of experience navigating the intersection of
            human psychology and digital interfaces, I build environments
            that feel structural, permanent, and essential. I do not follow
            trends; I follow the logic of the medium.
          </p>
        </div>
      </RevealSection>

      {/* Key facts */}
      <RevealSection className="mt-xxl" delay={200}>
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 mb-lg md:mb-0">
            <p className="font-body text-label-caps text-on-surface-variant tracking-widest uppercase">
              02 / LOGISTICS
            </p>
          </div>
          <div className="md:col-span-8">
            {FACTS.map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between items-center py-md border-t border-outline-variant"
              >
                <span className="font-body text-label-caps text-on-surface-variant tracking-widest uppercase">
                  {label}
                </span>
                <span className="font-body text-body-md text-on-surface uppercase">
                  {value}
                </span>
              </div>
            ))}
            <div className="border-t border-outline-variant" />
          </div>
        </div>
      </RevealSection>

      {/* Skills */}
      <RevealSection className="mt-xxl" delay={300}>
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-4 mb-lg md:mb-0">
            <p className="font-body text-label-caps text-on-surface-variant tracking-widest uppercase">
              03 / CAPABILITIES
            </p>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-x-lg gap-y-md">
            {SKILLS.map((skill) => (
              <div key={skill} className="flex items-center gap-xs">
                <span className="w-1.5 h-1.5 bg-primary flex-shrink-0" />
                <span className="font-mono text-mono-ui uppercase tracking-widest text-on-surface">
                  {skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>
    </main>
  );
}
