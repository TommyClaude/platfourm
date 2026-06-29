import Image from "next/image";
import type { Project } from "@/lib/site";

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

/**
 * Presentational project card used on the homepage showcase (and reusable on
 * the future Projects page). Image zooms gently and the whole card lifts on
 * hover via the shared `.card` style.
 */
export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card group h-full overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.cover}
          alt={project.location ? `${project.title} — ${project.location}` : project.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-70" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wide text-brand backdrop-blur">
          {project.category}
        </span>
      </div>
      <div className="p-6">
        {project.location && (
          <p className="flex items-center gap-1.5 text-sm font-medium text-muted">
            <PinIcon />
            {project.location}
          </p>
        )}
        <h3
          className={`text-xl font-bold text-ink transition-colors group-hover:text-brand ${
            project.location ? "mt-1.5" : ""
          }`}
        >
          {project.title}
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.scope.slice(0, 3).map((s) => (
            <span
              key={s}
              className="rounded-full border border-line bg-cloud px-2.5 py-1 text-xs font-medium text-ink-700"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
