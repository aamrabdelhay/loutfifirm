import { FirmHome } from "@/components/firm-home";
import { FlyHome } from "@/components/flythrough/fly-home";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { getContent, listServices } from "@/lib/content";

export const dynamic = "force-dynamic";

const PRE = "(function(){try{var d=document.documentElement,w=window,n=navigator;if(w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches)return;if((n.hardwareConcurrency||8)<=2)return;if(n.deviceMemory&&n.deviceMemory<=2)return;if(n.connection&&n.connection.saveData)return;if(!(w.CSS&&w.CSS.supports&&w.CSS.supports('transform-style','preserve-3d')))return;d.setAttribute('data-lf','on');}catch(e){}})();";

export default async function HomePage() {
  if (process.env.HOME_MODE !== "flythrough") return <FirmHome />;
  const [content, services] = await Promise.all([getContent(), listServices()]);
  const { hero, stats, why, cta, general } = content;
  const fly = {
    badge: hero.badge, role: hero.prefix, bullets: hero.titles, portraitSrc: hero.image,
    stats: stats.slice(0, 4).map((s) => [s.value, s.label]),
    whyKicker: why.label, whyTitle: why.title,
    why: why.features.slice(0, 3).map((f) => [f.title, f.text]),
    svc: services.slice(0, 3).map((s) => [s.title, s.summary]),
    ctaTitle: cta.title, ctaText: cta.text, contactLabel: cta.button,
    contactHref: "/contact", bookHref: "/contact",
  };
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRE }} />
      <div id="lf-legacy"><FirmHome /></div>
      <div id="lf-3d-wrap">
        <SiteHeader siteName={general.siteName} siteNameEn={general.siteNameEn} tagline={general.tagline} headerCta={general.headerCta} />
        <div role="main"><FlyHome content={fly} /></div>
        <SiteFooter content={content} />
      </div>
    </>
  );
}
