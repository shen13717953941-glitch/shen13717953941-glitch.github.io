export default function Footer() {
  return (
    <footer className="w-full bg-surface border-t border-outline-variant">
      <div className="flex justify-between items-center px-margin py-lg w-full max-w-content mx-auto">
        <p className="font-body text-label-caps text-on-surface-variant uppercase tracking-widest">
          © 2024 PORTFOLIO. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-lg">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-200 uppercase tracking-widest"
          >
            GITHUB
          </a>
          <a
            href="#"
            className="font-body text-label-caps text-on-surface-variant hover:text-tertiary transition-colors duration-200 uppercase tracking-widest"
          >
            WECHAT
          </a>
        </div>
      </div>
    </footer>
  );
}
