import Link from "next/link";
import Reveal from "@/components/Reveal";
import ServiceIcon from "@/components/ServiceIcon";
import { services } from "@/lib/site";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-cloud py-24 lg:py-28">
      <div className="container-px">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-[2.85rem]">
              One team for the whole build.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              From private homes to complex public-sector projects, we manage every stage in-house —
              so the people you start with are the people who hand over the keys.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/#contact" className="btn btn-outline whitespace-nowrap">
              Discuss your project
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 70}>
              <article className="card group h-full p-7">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-cloud-200 text-brand transition-colors duration-300 group-hover:from-bright group-hover:to-brand group-hover:text-white">
                  <ServiceIcon name={s.icon} className="h-7 w-7" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2.5 text-[0.97rem] leading-relaxed text-muted">{s.blurb}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
