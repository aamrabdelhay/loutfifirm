import { cn } from "@/lib/utils";

const CATEGORY_STYLES: Record<string, { cover: string; band: string; ink: string }> = {
  civil: { cover: "from-[#282f5a] via-[#1a2144] to-[#11162f]", band: "bg-gold", ink: "text-white" },
  ip: { cover: "from-[#343d6c] via-[#242d55] to-[#141a39]", band: "bg-gold", ink: "text-white" },
  translation: { cover: "from-[#20294d] via-[#1a2144] to-[#10152e]", band: "bg-gold-deep", ink: "text-white" },
  french: { cover: "from-[#252a45] via-[#171e3e] to-[#10152e]", band: "bg-gold", ink: "text-white" },
};

export function BookCover({ title, category, year, note, tall = false }: {
  title: string; category: string; year?: string; note?: string; tall?: boolean;
}) {
  const style = CATEGORY_STYLES[category] ?? CATEGORY_STYLES.civil;
  return (
    <div className={cn("group relative w-full overflow-hidden rounded-sm shadow-[0_18px_36px_-14px_rgba(7,17,31,0.55)] transition-transform duration-500 hover:-translate-y-1.5", tall ? "aspect-[3/4.3]" : "aspect-[3/4]")}>
      <div className={cn("absolute inset-0 bg-gradient-to-br", style.cover)} />
      <div className="absolute inset-y-0 start-0 w-[10px] bg-gradient-to-l from-black/45 to-transparent" />
      <div className="absolute inset-y-3 start-[10px] w-px bg-gold/40" />
      <div className="pointer-events-none absolute inset-3 rounded-[3px] border border-gold/30" />
      <div className="relative flex h-full flex-col p-5 ps-7">
        <span className={cn("h-0.5 w-8 rounded-full", style.band)} />
        <h4 className={cn("font-display mt-3 flex-1 font-bold leading-relaxed line-clamp-5", style.ink, title.length > 40 ? "text-sm" : "text-base")}
          dir={category === "french" ? "ltr" : "rtl"}
          style={category === "french" ? { textAlign: "left", fontFamily: "var(--font-latin)" } : undefined}>
          {title}
        </h4>
        {note ? <span className="mb-2 inline-flex w-fit items-center rounded-full border border-gold/40 bg-gold/10 px-2.5 py-0.5 text-[10px] font-bold text-gold">{note}</span> : null}
        <div className="flex items-end justify-between"><span className="font-latin text-[10px] uppercase tracking-[0.25em] text-white/55">Dr. H. Loutfi</span>{year ? <span className="text-xs font-bold text-white/80">{year}</span> : null}</div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-l from-white/8 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    </div>
  );
}
