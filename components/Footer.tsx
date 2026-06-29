import Link from "next/link";
import Logo from "./Logo";
import { site, contact, nav, services } from "@/lib/site";

export default function Footer() {
  // Evaluated at build time (server component) — stays current on each rebuild.
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-white/70">
      {/* glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-brand/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-bright/15 blur-3xl"
      />

      <div className="container-px relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              An Australian construction company building relationships and results — from concept to
              completion.
            </p>
            <a
              href={contact.phoneHref}
              className="mt-6 inline-flex items-center gap-2 font-display text-lg font-semibold text-white transition-colors hover:text-sky"
            >
              {contact.phoneDisplay}
            </a>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
              What we do
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 5).map((s) => (
                <li key={s.title}>
                  <Link href="/#services" className="transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">
              Get in touch
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <span className="block text-white">{contact.director}</span>
                <span className="text-white/55">{contact.role}</span>
              </li>
              <li>
                <a href={contact.emailHref} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className="transition-colors hover:text-white">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="text-white/55">{contact.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>{contact.website}</p>
        </div>
      </div>
    </footer>
  );
}
