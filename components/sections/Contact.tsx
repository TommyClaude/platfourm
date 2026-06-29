import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/lib/site";

function Icon({ d }: { d: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const details = [
  {
    label: "Call us",
    value: contact.phoneDisplay,
    href: contact.phoneHref,
    icon: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z",
  },
  {
    label: "Email us",
    value: contact.email,
    href: contact.emailHref,
    icon: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2 8 6 8-6",
  },
  {
    label: "Visit / service area",
    value: contact.location,
    href: null,
    icon: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-24 lg:py-28">
      <div className="container-px grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Details */}
        <Reveal>
          <p className="eyebrow">Get in touch</p>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-[2.85rem]">
            Let&apos;s talk about your build.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Tell us what you&apos;re planning and we&apos;ll get back to you. For anything urgent,
            give {contact.director.split(" ")[0]} a call directly.
          </p>

          <div className="mt-9 space-y-3">
            {details.map((d) => {
              const inner = (
                <div className="flex items-center gap-4 rounded-2xl border border-line bg-cloud p-4 transition-colors hover:border-bright/50">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
                    <Icon d={d.icon} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      {d.label}
                    </p>
                    <p className="font-display font-semibold text-ink">{d.value}</p>
                  </div>
                </div>
              );
              return d.href ? (
                <a key={d.label} href={d.href} className="block">
                  {inner}
                </a>
              ) : (
                <div key={d.label}>{inner}</div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-4 rounded-2xl bg-gradient-to-br from-bright/10 to-brand/10 p-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-bright to-brand font-display font-bold text-white">
              SW
            </div>
            <div>
              <p className="font-display font-semibold text-ink">{contact.director}</p>
              <p className="text-sm text-muted">{contact.role}</p>
            </div>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={80}>
          <div className="rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_30px_70px_-45px_rgba(17,22,29,0.4)] sm:p-8 lg:p-10">
            <h3 className="text-2xl font-bold">Send an enquiry</h3>
            <p className="mt-1.5 text-sm text-muted">
              We typically reply within one business day.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
