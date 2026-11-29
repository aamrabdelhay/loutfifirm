import { PhoneValue } from "@/features/call/phone-value";
import { isMobileLabel } from "@/features/call/phone-check";
import Link from "next/link";
import { Lock } from "lucide-react";
import { listServices } from "@/lib/content";
import type { SiteContent } from "@/lib/default-content";

export async function SiteFooter({ content }: { content: SiteContent }) {
  const { contact, footer, general } = content;
  const services = await listServices();
  const year = new Date().getFullYear();
  const col = "mb-5 text-[11px] font-bold uppercase tracking-[0.22em] text-gold";
  const lnk = "text-[13px] text-white/75 transition-colors hover:text-white";
  return (
    <footer className="text-white">
      <div className="bg-warm"><div className="container-x flex flex-col items-start justify-between gap-5 py-9 md:flex-row md:items-center">
        <p className="text-lg font-extrabold text-ink-900">{content.cta.title}</p><Link href="/contact" className="btn-box-dark">{content.cta.button}</Link>
      </div></div>
      <div className="bg-ink-900"><div className="container-x py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1.3fr_1.3fr]">
          <div>
            <div className="flex items-center gap-3"><span className="grid size-12 place-items-center overflow-hidden rounded-xl bg-[#F7F5F0] ring-1 ring-white/20"><img src="/loutfi-mark.svg" alt="شعار مكتب لوتفي للمحاماة" className="h-full w-full object-contain p-0.5" /></span>
              <span className="leading-tight"><span className="block text-lg font-extrabold">{general.siteName}</span><span className="block font-latin text-[10px] uppercase tracking-[0.28em] text-white/65">{general.siteNameEn}</span></span>
            </div>
            <p className="mt-5 max-w-xs text-[13px] leading-7 text-white/70">{footer.description}</p>
            <a href={"mailto:" + contact.email} className="mt-5 inline-block text-sm text-white/90 underline underline-offset-4" dir="ltr">{contact.email}</a>
          </div>
          <div><h4 className={col}>المكتب</h4><ul className="space-y-3">
            {[["/about","عن الدكتور"],["/academia","الأكاديمية والبحث"],["/awards","الجوائز والعضويات"],["/press","البيانات الصحفية"],["/contact","تواصل معنا"]].map(([href,label]) => <li key={href}><Link href={href} className={lnk}>{label}</Link></li>)}
          </ul></div>
          <div><h4 className={col}>مجالات الخدمة</h4><ul className="space-y-3">
            {services.slice(0,9).map((sv) => <li key={sv.id}><Link href={"/services#s-" + sv.id} className={lnk}>{sv.title}</Link></li>)}
            {services.length===0 ? <li><Link href="/services" className={lnk}>الخدمات القانونية</Link></li> : null}
          </ul></div>
          <div><h4 className={col}>أخرى</h4><ul className="space-y-3">
            {[["/articles","المقالات"],["/media","وسائط ومحاضرات"],["/studies","الدراسات القانونية"],["/guides","أدلة الحقوق"],["/library","المكتبة القانونية"],["/faq","اسألنا"],["/events","الفعاليات"],["/training","التدريب"]].map(([href,label]) => <li key={href}><Link href={href} className={lnk}>{label}</Link></li>)}
          </ul>
          <h4 className={col + " mt-8"}>المكاتب</h4><ul className="space-y-3 text-[13px] text-white/70">
            {contact.offices.map((o) => <li key={o.name}><span className="block font-bold text-white/90">{o.name}</span>{o.lines.map((line) => <span key={line} className="block">{line}</span>)}</li>)}
          </ul>
          <ul className="mt-5 space-y-2 text-[13px]">
            {contact.phones.filter((p) => !isMobileLabel(p.label)).map((p) => <li key={p.label}><span className="me-2 text-white/55">{p.label}</span><PhoneValue value={p.value} mobile={false} className="text-white/90" /></li>)}
            <li><span className="me-2 text-white/55">محمول المكتب</span><span className="text-white/90" dir="ltr">01222411292</span></li>
            <li className="text-white/60">{contact.hours}</li>
          </ul></div>
        </div>
        <p className="mt-12 max-w-4xl text-[11px] leading-6 text-white/45">{footer.note}</p>
      </div>
      <div className="border-t border-white/10"><div className="container-x flex flex-col items-center justify-between gap-4 py-5 text-center text-xs text-white/55 md:flex-row md:text-start">
        <p className="flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 leading-6"><span>جميع الحقوق محفوظة</span><span aria-hidden="true">·</span><span dir="ltr" className="inline-block">© {year}</span><span aria-hidden="true">·</span><span>أ.د/ حسام لطفي للمحاماة والاستشارات القانونية</span><span aria-hidden="true">·</span><span dir="ltr" className="inline-block">Designed &amp; Developed by Amr Abdelhay</span></p>
        <Link href="/admin" className="inline-flex min-h-10 items-center justify-center gap-2 border border-white/20 px-4 py-2 text-white/70 transition-colors hover:border-white/50 hover:text-white"><Lock size={14}/><span>دخول الإدارة</span></Link>
      </div></div></div>
    </footer>
  );
}
