import { site } from "@/lib/site";

export function ContactIntro() {
  return (
    <div className="lg:sticky lg:top-32 lg:self-start">
      <h1 id="contact-title" className="text-[2.6rem] font-semibold leading-[1.08] tracking-[-0.02em] sm:text-6xl">
        Let’s start a conversation
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-stone-mute">
        Are you an advertiser, a direct brand or a company with an idea for working together? Tell us what you have in
        mind.
      </p>
      <h2 className="mt-10 text-xl font-semibold">Useful things to mention</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-lg leading-relaxed text-stone-mute marker:text-sand">
        <li>What you sell, and in which states</li>
        <li>Who you want to reach, and who you cannot accept</li>
        <li>What you have already tried</li>
      </ul>
      {site.contactEmail ? (
        <p className="mt-8 text-lg">
          Or write to{" "}
          <a href={`mailto:${site.contactEmail}`} className="font-semibold text-sand underline underline-offset-4">
            {site.contactEmail}
          </a>
        </p>
      ) : null}
    </div>
  );
}
