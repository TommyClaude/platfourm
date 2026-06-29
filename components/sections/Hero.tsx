import Image from "next/image";
import Link from "next/link";
import { contact } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
      {/* Background image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 animate-kenburns">
          <Image
            src="/images/hero.webp"
            alt="A completed Platfourm residential build with a fresh coastal façade under a clear blue sky"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Legibility gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink/92 via-ink/45 to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/15 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/55 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-px relative z-10 w-full pb-16 pt-32 sm:pb-20 lg:pb-28">
        <div className="max-w-3xl">
          <p className="eyebrow eyebrow--light reveal is-visible">
            Australian Construction Company
          </p>

          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            We build relationships,
            <br />
            not just <span className="text-gradient">buildings</span>.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            New builds, renovations and commercial fitouts — delivered end to end, from the very
            first concept to the final handover.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link href="/#projects" className="btn btn-primary">
              View our work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m13 6 6 6-6 6" />
              </svg>
            </Link>
            <Link href="/#contact" className="btn btn-ghost-light">
              Start a project
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/70">
            <span className="inline-flex items-center gap-2">
              <Dot /> Established {2016}
            </span>
            <span className="inline-flex items-center gap-2">
              <Dot /> Concept to completion
            </span>
            <a href={contact.phoneHref} className="inline-flex items-center gap-2 font-semibold text-white hover:text-sky">
              <Dot /> {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/60 lg:flex">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.2em]">Scroll</span>
        <svg className="animate-nudge" width="18" height="24" viewBox="0 0 18 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 4v14" />
          <path d="m4 13 5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="h-1.5 w-1.5 rounded-full bg-bright" aria-hidden />;
}
