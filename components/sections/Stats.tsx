import Reveal from "@/components/Reveal";
import { stats } from "@/lib/site";

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white lg:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[60rem] -translate-x-1/2 rounded-full bg-brand/20 blur-3xl"
      />
      <div className="container-px relative">
        <div className="grid grid-cols-2 gap-y-10 sm:gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className="relative px-2 text-center sm:px-6 lg:border-l lg:border-white/10 lg:first:border-l-0"
            >
              <p className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                <span className="text-gradient">{s.value}</span>
              </p>
              <p className="mt-2 font-display text-base font-semibold text-white">{s.label}</p>
              <p className="mt-0.5 text-sm text-white/50">{s.sub}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
