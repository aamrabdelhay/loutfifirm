import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { LegacyHome } from "@/components/legacy-home";
import { FlyHome } from "@/components/flythrough/fly-home";
import { getContent, listServices } from "@/lib/content";

export const dynamic = "force-dynamic";

// (?force3d=1 is a QA-only override of the device checks.)
// Runs before paint: decides whether the 3D flythrough may be used. Same rules as the client check.
// If any rule fails, data-lf is never set and the legacy homepage below is shown as before.
const PRE = `(function(){try{var d=document.documentElement,w=window,n=navigator;
if(/[?&]static=1/.test(location.search))return;
if(/[?&]force3d=1/.test(location.search)){d.setAttribute('data-lf','on');return;}
if(w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if((n.hardwareConcurrency||8)<=2)return;
if(n.deviceMemory&&n.deviceMemory<=2)return;
if(n.connection&&n.connection.saveData)return;
if(!(w.CSS&&CSS.supports&&CSS.supports('transform-style','preserve-3d')))return;
d.setAttribute('data-lf','on');}catch(e){}})();`;

export default async function HomePage() {
  // ROLLBACK: set HOME_FLYTHROUGH=0 in Vercel env (no code change, takes effect on next request)
  // to serve the previous homepage exactly as before.
  if (process.env.HOME_FLYTHROUGH === "0") return <LegacyHome />;

  const [content, services] = await Promise.all([getContent(), listServices()]);
  const { hero, stats, why, cta, general } = content;
  const svc = services.slice(0, 3).map((s) => [s.title, s.summary]);

  const fly = {
    badge: hero.badge,
    role: hero.prefix,
    bullets: hero.titles,
    portraitSrc: hero.image,
    stats: stats.slice(0, 4).map((s) => [s.value, s.label]),
    whyKicker: why.label,
    whyTitle: why.title,
    why: why.features.slice(0, 3).map((f) => [f.title, f.text]),
    ...(svc.length === 3 ? { svc } : {}),
    ctaTitle: cta.title,
    ctaText: cta.text,
    contactLabel: cta.button,
    contactHref: "/contact",
    bookHref: "/contact",
  };

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: PRE }} />
      <div id="lf-legacy">
        <LegacyHome />
      </div>
      <div id="lf-3d-wrap">
        <SiteHeader
          siteName={general.siteName}
          siteNameEn={general.siteNameEn}
          tagline={general.tagline}
          headerCta={general.headerCta}
        />
        {/* div, not <main>: globals.css sets main{overflow-x:hidden} on mobile, which breaks position:sticky */}
        <div role="main">
          <FlyHome content={fly} />
        </div>
        <SiteFooter content={content} />
      </div>
    </>
  );
}
