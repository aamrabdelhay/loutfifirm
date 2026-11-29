"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowLeft, ChevronDown } from "lucide-react";
import { NAV_GROUPS } from "@/lib/nav-groups";
import { cn } from "@/lib/utils";
import { LANGUAGE_OPTIONS, NAV_LABELS, useSiteLanguage } from "@/components/site-language";

export type HeaderProps = { siteName: string; siteNameEn: string; tagline: string; headerCta: string; };
const headerCopy = {
  ar: { cta: "احجز موعد", menu: "القائمة", language: "اللغة" },
  en: { cta: "Book an appointment", menu: "Menu", language: "Language" },
  fr: { cta: "Prendre rendez-vous", menu: "Menu", language: "Langue" },
} as const;
const siteNames = { ar: "أ.د/ حسام لطفي", en: "Dr. Hossam Loutfi", fr: "Dr Hossam Loutfi" } as const;
const taglines = { ar: "مكتب المحاماة والاستشارات القانونية", en: "LAW FIRM & LEGAL CONSULTANCY", fr: "CABINET D’AVOCATS & CONSEIL JURIDIQUE" } as const;

export function SiteHeader({ siteName, siteNameEn, tagline, headerCta }: HeaderProps) {
  const { language, setLanguage } = useSiteLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = headerCopy[language];
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname, language]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const label = (href: string, fallback: string) => NAV_LABELS[language][href as keyof typeof NAV_LABELS.ar] ?? fallback;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500",
      scrolled || pathname !== "/" || open ? "border-b border-white/10 bg-ink-900/97 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-ink-950/70 to-transparent")}>
      <div className="container-x">
        <div className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" className="group flex min-w-0 items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#F7F5F0] ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105">
              <img src="/loutfi-mark.svg" alt="شعار مكتب لوتفي للمحاماة" className="h-full w-full object-contain p-0.5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-lg font-extrabold text-white">{siteNames[language] || siteName}</span>
              <span className="block truncate font-latin text-[9px] uppercase tracking-[0.18em] text-white/70 md:text-[10px] md:tracking-[0.28em]">{taglines[language] || tagline}</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 xl:flex" aria-label={t.menu}>
            {NAV_GROUPS.map((g) => <div key={g.label} className="group relative">
              <button type="button" className="nav-link inline-flex items-center gap-1.5 text-white">{g.label}<ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180" /></button>
              <div className="invisible absolute start-0 top-full z-50 min-w-60 translate-y-2 border-t-2 border-gold bg-ink-900/98 py-2 opacity-0 shadow-[0_24px_50px_-18px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                {g.items.map((item) => <Link key={item.href} href={item.href} className={cn("block px-5 py-2.5 text-sm text-white/80 transition-colors hover:bg-white/5 hover:text-white", pathname === item.href && "text-gold")}>{label(item.href, item.label)}</Link>)}
              </div>
            </div>)}
            <Link href="/" className={cn("nav-link", pathname === "/" && "active")}>الرئيسية</Link>
          </nav>
          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <div className="notranslate relative flex items-center gap-0.5" aria-label={t.language}>
              {LANGUAGE_OPTIONS.map((option) => <button key={option.code} type="button" onClick={() => setLanguage(option.code)} aria-pressed={language === option.code} aria-label={option.label}
                className={cn("notranslate border-b px-2 py-1.5 text-[11px] font-bold tracking-wider transition-all duration-200", language === option.code ? "border-gold text-gold" : "border-transparent text-white/75 hover:text-white")}>{option.code.toUpperCase()}</button>)}
            </div>
            <Link href="/contact" className="hidden items-center gap-2 border border-white/60 px-5 py-2.5 text-xs font-bold tracking-wider text-white transition-colors hover:bg-white hover:text-ink-900 xl:inline-flex">{t.cta || headerCta}<ArrowLeft size={16} /></Link>
            <button type="button" onClick={() => setOpen(!open)} className="grid size-11 place-items-center border border-white/40 text-white xl:hidden" aria-label={t.menu} aria-expanded={open}>{open ? <X size={22} /> : <Menu size={22} />}</button>
          </div>
        </div>
      </div>
      <div className={cn("overflow-hidden bg-ink-900/98 backdrop-blur-xl transition-all duration-500 xl:hidden", open ? "max-h-[calc(100vh-4.5rem)] border-t border-white/10" : "max-h-0")}>
        <nav className="container-x flex max-h-[calc(100vh-6rem)] flex-col gap-1 overflow-y-auto py-6" aria-label={t.menu}>
          <Link href="/" className="px-4 py-3 text-base font-bold text-white">الرئيسية</Link>
          {NAV_GROUPS.map((g) => <div key={g.label} className="border-t border-white/10 py-3">
            <p className="px-4 pb-2 text-xs font-bold tracking-widest text-gold">{g.label}</p>
            {g.items.map((item) => <Link key={item.href} href={item.href} className={cn("block px-4 py-2.5 text-sm text-white/75 hover:bg-white/5 hover:text-white", pathname === item.href && "text-gold")}>{label(item.href, item.label)}</Link>)}
          </div>)}
          <Link href="/contact" className="btn-box mt-4 w-full">{t.cta || headerCta}<ArrowLeft size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
