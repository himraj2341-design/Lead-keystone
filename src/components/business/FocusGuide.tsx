import { Container } from "@/components/ui/Container";
import { cn } from "@/components/ui/cn";
import { focuses, type Focus } from "@/lib/focuses";

const groups: Array<{ kind: Focus["kind"]; label: string }> = [
  { kind: "service", label: "Services" },
  { kind: "category", label: "Specialist markets" },
];

function FocusEntry({ focus }: { focus: Focus }) {
  const category = focus.kind === "category";
  return (
    <article
      id={focus.id}
      aria-labelledby={`${focus.id}-title`}
      className={cn("scroll-mt-28", category && "rounded-t-[3rem] bg-lift p-7 sm:p-12")}
    >
      <h2 id={`${focus.id}-title`} className="text-3xl font-semibold leading-tight sm:text-[2.6rem]">
        {focus.title}
      </h2>
      <p className="mt-5 text-xl leading-relaxed">{focus.lead}</p>
      <p className="mt-4 text-lg leading-relaxed text-stone-mute">{focus.body}</p>
      <dl className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {focus.points.map((point) => (
          <div key={point.title}>
            <dt className="text-lg font-semibold">{point.title}</dt>
            <dd className="mt-1 leading-relaxed text-stone-mute">{point.text}</dd>
          </div>
        ))}
      </dl>
      {focus.note ? <p className="mt-9 rounded-lg bg-deep p-5 leading-relaxed">{focus.note}</p> : null}
    </article>
  );
}

/** Reads like a handbook: a contents list stays in view beside the entries. */
export function FocusGuide() {
  return (
    <Container className="grid gap-14 py-16 sm:py-24 lg:grid-cols-[15rem_1fr] lg:gap-20">
      <nav aria-label="On this page" className="self-start lg:sticky lg:top-28">
        {groups.map((group) => (
          <div key={group.kind} className="mb-7">
            <p className="font-display text-lg font-semibold">{group.label}</p>
            <ul className="mt-2">
              {focuses
                .filter((focus) => focus.kind === group.kind)
                .map((focus) => (
                  <li key={focus.id}>
                    <a href={`#${focus.id}`} className="block py-1.5 text-stone-mute transition-colors hover:text-sand">
                      {focus.navLabel}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <a href="#partnerships" className="font-display text-lg font-semibold transition-colors hover:text-sand">
          Advertiser partnerships
        </a>
      </nav>
      <div className="max-w-[50rem] space-y-20 sm:space-y-24">
        {focuses.map((focus) => (
          <FocusEntry key={focus.id} focus={focus} />
        ))}
      </div>
    </Container>
  );
}
