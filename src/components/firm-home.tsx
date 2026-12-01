import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/ui";
import { YoutubeCard } from "@/components/youtube-card";
import { BookCover } from "@/components/book-cover";
import { IconPanel, LIB_POS } from "@/components/media-panel";
import { getContent, listServices, listArticles, listMedia, listBooks, listAwards } from "@/lib/content";
import { formatArDate } from "@/lib/utils";

export async function FirmHome() {
  const [content, services, articles, media, books, awards] = await Promise.all([
    getContent(), listServices(), listArticles(), listMedia(), listBooks(), listAwards(),
  ]);
  const { hero, stats, why, about, general } = content;
  const featuredBooks = books.filter((b) => b.featured).slice(0, 4);

  return (
    <>
      <SiteHeader siteName={general.siteName} siteNameEn={general.siteNameEn} tagline={general.tagline} headerCta={general.headerCta} />
      <main>
        <section className="relative isolate flex min-h-[78vh] items-center overflow-hidden bg-ink-950 md:min-h-[86vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/library.jpg" alt="" className="absolute inset-0 -z-20 size-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink-950/85 via-ink-950/55 to-ink-950/20" />
          <div className="container-x pt-24 pb-16">
            <Reveal className="max-w-3xl">
              <h1 className="text-[2.1rem] font-light leading-[1.4] text-white md:text-[3.6rem] md:leading-[1.3]">{hero.badge}</h1>
              <p className="mt-4 text-base font-bold text-white/80 md:text-lg">أ.د/ {hero.name}</p>
              <div className="mt-9"><Link href="/services" className="btn-box">عرض مجالات الخدمة</Link></div>
            </Reveal>
          </div>
        </section>
        <div className="bg-warm">
          <p className="container-x py-6 text-center text-sm font-medium tracking-wide text-ink-900 md:text-base">{hero.titles.slice(0, 2).join("  ·  ")}</p>
        </div>
        {services.length > 0 ? (
          <section className="bg-ink-900 py-16 md:py-24">
            <div className="container-x">
              <h2 className="text-center text-xl font-extrabold tracking-[0.12em] text-white md:text-3xl">مجالات الخدمة القانونية</h2>
              <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
                {services.slice(0, 9).map((s, i) => (
                  <Reveal key={s.id} delay={(i % 3) * 70}>
                    <Link href={"/services#s-" + s.id} className="group block">
                      <IconPanel icon={s.icon} className="aspect-[4/3] transition-transform duration-700 group-hover:brightness-125" />
                      <span className="mt-5 block text-lg font-extrabold text-gold">{s.title}</span>
                      <span className="mt-3 block text-[13px] leading-7 text-white/75 line-clamp-5">{s.summary}</span>
                      <span className="u-link mt-4 text-white">المزيد عن {s.title}</span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}
        <section className="bg-white py-16 md:py-24">
          <div className="container-x grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={hero.image} alt={hero.name} loading="lazy" className="aspect-[4/4.4] w-full object-cover" />
            </Reveal>
            <Reveal delay={100}>
              <div className="rule-t on-light">
                <span className="kicker block text-muted">{general.siteName}</span>
                <h2 className="mt-2 text-3xl font-light leading-snug text-ink-900 md:text-[2.6rem]">عن <b className="font-extrabold">الدكتور</b></h2>
                <p className="mt-5 text-base leading-9 text-muted">{about.lead}</p>
                <Link href="/about" className="u-link mt-6 text-ink-900">السيرة الذاتية الكاملة</Link>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-sand pt-8 md:grid-cols-4">
                {stats.map((st) => <div key={st.label}><div className="font-latin text-3xl font-semibold text-ink-900 md:text-4xl">{st.value}</div><div className="mt-1 text-xs font-bold text-muted">{st.label}</div></div>)}
              </div>
            </Reveal>
          </div>
        </section>
        {articles.length > 0 ? (
          <section className="bg-white pb-16 md:pb-24">
            <div className="container-x">
              <span className="kicker block text-muted">{general.siteName}</span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-wide text-ink-900 md:text-4xl">آخر التحديثات القانونية</h2>
              <Link href="/articles" className="u-link mt-4 text-ink-900">عرض كل المقالات</Link>
              <div className="mt-10 grid gap-8 md:grid-cols-3">
                {articles.slice(0, 3).map((a, i) => (
                  <Reveal key={a.id} delay={i * 80}>
                    <Link href={"/articles/" + a.id} className="group block">
                      {a.image ? <span className="block aspect-[16/10] overflow-hidden bg-ink-850">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={a.image} alt={a.title} loading="lazy" className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </span> : <IconPanel icon="Newspaper" className="aspect-[16/10]" />}
                      <span className="mt-4 block text-[11px] font-medium text-muted">{[a.category, formatArDate(a.createdAt)].filter(Boolean).join(" · ")}</span>
                      <span className="mt-2 block text-base font-extrabold leading-8 text-ink-900 line-clamp-3 group-hover:text-ink-700">{a.title}</span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        ) : null}
        <section className="bg-ink-900">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {why.features.slice(0, 4).flatMap((f, i) => {
              const text = <div key={"t" + i} className="flex flex-col justify-center bg-ink-900 px-8 py-12 lg:aspect-square lg:px-10"><span className="kicker text-white/60">{why.label}</span><h3 className="mt-3 text-lg font-extrabold text-white">{f.title}</h3><p className="mt-3 text-[13px] leading-7 text-white/75">{f.text}</p></div>;
              const photo = (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={"p" + i} src="/img/library.jpg" alt="" loading="lazy" className={"hidden aspect-square size-full object-cover sm:block " + LIB_POS[i % LIB_POS.length]} />
              );
              return i % 2 === 0 ? [photo, text] : [text, photo];
            })}
          </div>
          <div className="container-x py-14 text-center md:py-16"><h2 className="mx-auto max-w-3xl text-2xl font-light leading-snug text-white md:text-3xl">{why.title}</h2><p className="mx-auto mt-4 max-w-3xl text-sm leading-8 text-white/70">{why.paragraph}</p></div>
        </section>
        {awards.length > 0 ? (
          <section className="bg-white py-16 md:py-24"><div className="container-x"><span className="kicker block text-muted">{general.siteName}</span><h2 className="mt-2 text-2xl font-extrabold tracking-wide text-ink-900 md:text-4xl">الجوائز والعضويات</h2><div className="mt-10 grid gap-5 md:grid-cols-3">
            {awards.slice(0, 3).map((a) => <div key={a.id} className="flex flex-col border border-sand p-7"><span className="font-latin text-sm font-semibold text-gold-deep">{a.year}</span><h3 className="mt-3 flex-1 text-lg font-extrabold leading-8 text-ink-900">{a.title}</h3><Link href="/awards" className="btn-box-dark mt-6 w-full">عرض التفاصيل</Link></div>)}
          </div></div></section>
        ) : null}
        {featuredBooks.length > 0 ? (
          <section className="bg-cream py-16 md:py-24"><div className="container-x"><span className="kicker block text-muted">{general.siteName}</span><h2 className="mt-2 text-2xl font-extrabold tracking-wide text-ink-900 md:text-4xl">من مكتبة الدكتور</h2><Link href="/academia" className="u-link mt-4 text-ink-900">المكتبة الكاملة</Link><div className="mt-10 grid grid-cols-2 gap-6 md:gap-8 lg:grid-cols-4">
            {featuredBooks.map((b, i) => <Reveal key={b.id} delay={i * 80}><BookCover title={b.title} category={b.category} year={b.year} note={b.note} /></Reveal>)}
          </div></div></section>
        ) : null}
        {media.length > 0 ? (
          <section className="bg-ink-900 py-16 md:py-24"><div className="container-x"><span className="kicker block text-white/60">{general.siteName}</span><h2 className="mt-2 text-2xl font-extrabold tracking-wide text-white md:text-4xl">محاضرات ومداخلات مسجلة</h2><Link href="/media" className="u-link mt-4 text-white">جميع الوسائط</Link><div className="mt-10 grid gap-7 md:grid-cols-2">
            {media.slice(0, 2).map((m, i) => <Reveal key={m.id} delay={i * 100}><YoutubeCard url={m.url} title={m.title} source={m.source} dateLabel={m.dateLabel || formatArDate(m.createdAt)} large={i === 0} /></Reveal>)}
          </div></div></section>
        ) : null}
      </main>
      <SiteFooter content={content} />
    </>
  );
}
