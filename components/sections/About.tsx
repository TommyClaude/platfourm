import Image from "next/image";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/site";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-24 lg:py-28">
      <div className="container-px grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Imagery */}
        <Reveal className="order-last lg:order-first">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[1.5rem] shadow-[0_40px_80px_-40px_rgba(17,22,29,0.45)]">
              <Image
                src="/images/about-feature.webp"
                alt="Detailed timber panelling, a deep-teal feature wall and brass-toned balustrade — interior fitout by Platfourm"
                width={1300}
                height={1000}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Overlapping secondary image */}
            <div className="absolute -bottom-8 -right-4 hidden w-44 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block lg:w-52">
              <Image
                src="/images/about-secondary.webp"
                alt="Timber roof framing of a new build during construction"
                width={420}
                height={315}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -left-4 -top-6 rounded-2xl bg-ink px-5 py-4 text-white shadow-xl">
              <p className="font-display text-2xl font-extrabold leading-none">2016</p>
              <p className="mt-1 text-[0.7rem] uppercase tracking-[0.15em] text-white/60">
                Building since
              </p>
            </div>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={80}>
          <p className="eyebrow">Who we are</p>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-[2.85rem]">
            Focused on you — from the first sketch to the final handover.
          </h2>
          <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-muted">
            <p>
              Platfourm was founded in 2016 by Samuel Wilton out of a genuine passion for
              construction. From concept to completion, our focus is always the client — building
              open, collaborative relationships with the people and partners we work with to deliver
              results that go above and beyond.
            </p>
            <p>
              We&apos;re an Australian company with decades of experience handling new builds,
              renovations and extensions across both the private and public sectors — from aged-care
              facilities and office fitouts to airports, education and Specialist Disability
              Accommodation&nbsp;(SDA).
            </p>
          </div>

          {/* Director */}
          <div className="mt-9 flex items-center gap-4 rounded-2xl border border-line bg-cloud p-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-to-br from-bright to-brand font-display text-lg font-bold text-white">
              SW
            </div>
            <div>
              <p className="font-display font-semibold text-ink">{contact.director}</p>
              <p className="text-sm text-muted">{contact.role}</p>
            </div>
            <a
              href={contact.phoneHref}
              className="ml-auto hidden text-sm font-semibold text-brand hover:text-brand-700 sm:inline"
            >
              {contact.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
