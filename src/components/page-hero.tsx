import Link from "next/link";
import { Reveal } from "./ui";

export function PageHero({
  label, title, description, crumb, image,
}: {
  label: string; title: string; description?: string; crumb: string; image?: string;
}) {
  return (
    <section className="page-hero relative isolate bg-ink-900 pt-32 pb-14 md:pt-40 md:pb-20">
      {image ? <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-ink-950/70" />
      </> : null}
      <div className="container-x">
        <Reveal>
          <div className="crumbs mb-6 flex items-center gap-2 text-xs !text-white/60">
            <Link href="/" className="transition-colors hover:text-white">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white/90">{crumb}</span>
          </div>
          <div className="rule-t">
            <span className="kicker block text-gold">{label}</span>
            <h1 className="mt-3 max-w-4xl text-3xl font-light leading-[1.35] text-white md:text-5xl md:leading-[1.3]">{title}</h1>
            {description ? <p className="mt-5 max-w-3xl text-base leading-8 text-white/75 md:text-lg">{description}</p> : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
