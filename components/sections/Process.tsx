import Reveal from "@/components/Reveal";
import { processSteps } from "@/lib/site";

export default function Process() {
  return (
    <section className="bg-cloud py-24 lg:py-28">
      <div className="container-px">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">How we work</p>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-[2.85rem]">
            From concept to completion.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            A clear, collaborative process that keeps you informed at every milestone — no surprises,
            just steady progress.
          </p>
        </Reveal>

        <div className="relative mt-16">
          {/* connecting line (desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-line to-transparent lg:block"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, i) => (
              <Reveal key={step.no} delay={i * 90} as="li" className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-white font-display text-lg font-extrabold text-brand shadow-sm">
                  {step.no}
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">{step.title}</h3>
                <p className="mt-2 text-[0.97rem] leading-relaxed text-muted">{step.blurb}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
