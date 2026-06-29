import { sectors } from "@/lib/site";

/**
 * A quiet, continuously-scrolling strip of the sectors Platfourm delivers in —
 * stands in for a client-logo bar while reinforcing breadth of experience.
 */
export default function SectorsMarquee() {
  const items = [...sectors, ...sectors];
  return (
    <section className="border-y border-line bg-cloud py-5" aria-label="Sectors we work in">
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((s, i) => (
            <Item key={`a-${i}`} label={s} />
          ))}
        </div>
        <div aria-hidden className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((s, i) => (
            <Item key={`b-${i}`} label={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Item({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-10 whitespace-nowrap">
      <span className="font-display text-base font-semibold tracking-tight text-ink-700/80 sm:text-lg">
        {label}
      </span>
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-bright/70" />
    </span>
  );
}
