import Link from "next/link";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/site";

export default function CTA() {
  return (
    <section className="bg-white py-8 lg:py-12">
      <div className="container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-700 to-ink px-8 py-14 text-center sm:px-12 lg:px-16 lg:py-20">
            {/* decorative glows */}
            <div aria-hidden className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-bright/30 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-sky/20 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-4xl font-extrabold text-white sm:text-5xl">
                Let&apos;s build something exceptional.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Whether it&apos;s a new home, a renovation or a commercial fitout, we&apos;d love to
                hear about your project. Reach out for a no-obligation conversation.
              </p>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Link href="/#contact" className="btn bg-white text-brand hover:bg-sky-50">
                  Get in touch
                </Link>
                <a href={contact.phoneHref} className="btn btn-ghost-light">
                  Call {contact.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
