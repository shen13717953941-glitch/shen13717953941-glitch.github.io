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

const PROJECTS = [
  {
    index: '01',
    title: 'CRYPTIC CORE',
    description: 'Autonomous consensus engine for high-frequency distributed ledgers.',
    tags: ['RUST', 'WEBSOCKETS'],
    href: '#',
  },
  {
    index: '02',
    title: 'NEURAL LENS',
    description: 'Computer vision framework for industrial robotics and quality control.',
    tags: ['PYTHON', 'OPENCV'],
    href: '#',
  },
  {
    index: '03',
    title: 'SYNAPSE UI',
    description: 'A headless design system component library built for scale and accessibility.',
    tags: ['REACT', 'TYPESCRIPT'],
    href: '#',
  },
  {
    index: '04',
    title: 'VOID SPACE',
    description: 'Experimental 3D procedural landscape generator using Perlin noise.',
    tags: ['THREE.JS', 'GLSL'],
    href: '#',
  },
];

function ProjectRow({ project, delay }) {
  const ref = useReveal(0.05);
  return (
    <div
      ref={ref}
      className="reveal group relative w-full border-b border-outline-variant bg-surface hover:bg-surface-container transition-colors duration-300"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <a
        href={project.href}
        className="flex flex-col md:flex-row items-baseline gap-lg max-w-content mx-auto px-margin py-xl"
      >
        <span className="font-mono text-mono-ui text-outline-variant min-w-[40px]">
          {project.index}
        </span>
        <div className="flex-grow">
          <h2 className="font-headline text-headline-lg text-on-surface mb-xs group-hover:text-primary transition-colors duration-300 uppercase">
            {project.title}
          </h2>
          <div className="flex flex-col md:flex-row md:items-center gap-md">
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              {project.description}
            </p>
            <div className="flex gap-xs flex-wrap">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-surface-container-highest px-xs py-[2px] font-body text-label-caps text-on-surface-variant"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="md:ml-auto self-center">
          <span className="material-symbols-outlined text-primary text-4xl group-hover:translate-x-2 transition-transform duration-300">
            arrow_forward
          </span>
        </div>
      </a>
    </div>
  );
}

export default function Works() {
  return (
    <main className="pt-xxl min-h-screen">
      {/* Page heading */}
      <RevealSection className="w-full border-b border-outline-variant px-margin py-xl">
        <div className="max-w-content mx-auto">
          <h1 className="font-headline text-display uppercase text-on-surface leading-none">
            Selected<br />Works
          </h1>
          <p className="mt-md font-body text-body-lg text-on-surface-variant max-w-2xl">
            A curated selection of technical challenges and architectural
            explorations, emphasizing clean execution and uncompromising logic.
          </p>
        </div>
      </RevealSection>

      {/* Project rows */}
      <div className="w-full">
        {PROJECTS.map((project, i) => (
          <ProjectRow key={project.index} project={project} delay={i * 100} />
        ))}
      </div>

      {/* CTA bottom */}
      <RevealSection className="w-full px-margin py-xxl" delay={400}>
        <div className="max-w-content mx-auto border-t border-outline-variant pt-xl flex flex-col md:flex-row justify-between items-start gap-lg">
          <div>
            <p className="font-body text-label-caps text-tertiary uppercase tracking-[0.2em] mb-md">
              Inquiries
            </p>
            <h3 className="font-headline text-headline-lg text-on-surface">
              Let's build the next layer.
            </h3>
          </div>
          <div className="flex flex-col gap-sm">
            <a
              href="mailto:hello@portfolio.com"
              className="font-headline text-headline-md text-on-surface border-b-2 border-on-surface inline-block hover:text-primary hover:border-primary transition-colors duration-200"
            >
              hello@portfolio.com
            </a>
            <p className="font-body text-body-md text-on-surface-variant">
              Availability: Starting Q4 2024
            </p>
          </div>
        </div>
      </RevealSection>
    </main>
  );
}
