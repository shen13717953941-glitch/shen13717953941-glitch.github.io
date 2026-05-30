import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const NAV_LINKS = [
  { label: 'Home',    to: '/' },
  { label: 'About',   to: '/about' },
  { label: 'Works',   to: '/works' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-surface border-b border-outline-variant">
      <nav className="flex justify-between items-center px-margin py-md w-full max-w-content mx-auto">
        {/* Logo */}
        <NavLink
          to="/"
          className="font-headline text-headline-md font-bold text-on-surface tracking-tight"
        >
          PORTFOLIO
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-lg">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `font-body text-body-md transition-colors duration-200 ${
                  isActive
                    ? 'text-tertiary font-semibold'
                    : 'text-on-surface-variant hover:text-primary'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-on-surface"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-margin py-md flex flex-col gap-md">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-body text-body-md py-sm transition-colors duration-200 ${
                  isActive ? 'text-tertiary font-semibold' : 'text-on-surface-variant'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
