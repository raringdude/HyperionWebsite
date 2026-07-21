import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-abyss py-12">
      <div className="container-x flex flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex items-center gap-3">
          <Image
            src="/brand/icon-white.svg"
            alt="Hyperion icon"
            width={28}
            height={28}
          />
          <span className="text-xs tracking-[0.3em] text-mist">
            HYPERION RESIDENTIAL GROUP
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-mist">
          <a href="#platform" className="transition hover:text-white">
            Platform
          </a>
          <a href="#services" className="transition hover:text-white">
            Services
          </a>
          <a href="#company" className="transition hover:text-white">
            Company
          </a>
          <a
            href="mailto:info@hyperionrg.com"
            className="transition hover:text-white"
          >
            info@hyperionrg.com
          </a>
          <a
            href="https://www.linkedin.com/company/hyperion-residential/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hyperion Residential Group on LinkedIn"
            className="text-gold-light transition hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.31h4.52V23H.24V8.31zM8.34 8.31h4.33v2h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.92V23h-4.51v-7.11c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.73 1.85-2.73 3.76V23H8.34V8.31z" />
            </svg>
          </a>
        </nav>

        <p className="text-xs text-mist/60">
          © {new Date().getFullYear()} Hyperion Residential Group
        </p>
      </div>
    </footer>
  );
}
