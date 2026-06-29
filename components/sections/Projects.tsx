import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/site";

export default function Projects() {
  const [feature, ...rest] = projects;

  return (
    <section id="projects" className="scroll-mt-24 bg-white py-24 lg:py-28">
      <div className="container-px">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Selected work</p>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-[2.85rem]">
            Projects that speak for themselves.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            A snapshot of recent work across residential, commercial, education and aged care — each
            delivered with the same care, whatever the scale.
          </p>
        </Reveal>

        {/* Feature project */}
        <Reveal className="mt-14">
          <article className="card group grid overflow-hidden lg:grid-cols-2">
            <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto">
              <Image
                src={feature.cover}
                alt={feature.location ? `${feature.title} — ${feature.location}` : feature.title}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-brand backdrop-blur">
                {feature.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-bright-600">
                Featured project
              </p>
              <h3 className="mt-3 text-3xl font-extrabold sm:text-4xl">{feature.title}</h3>
              {feature.location && (
                <p className="mt-1.5 font-medium text-muted">{feature.location}</p>
              )}
              <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">{feature.summary}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {feature.scope.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line bg-cloud px-3 py-1.5 text-sm font-medium text-ink-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </Reveal>

        {/* Grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 70}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Link href="/#contact" className="btn btn-dark">
            Start your project with us
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" />
              <path d="m13 6 6 6-6 6" />
            </svg>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
