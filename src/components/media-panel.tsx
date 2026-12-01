import { Icon } from "@/components/ui";

export function IconPanel({ icon, className = "" }: { icon?: string; className?: string }) {
  return (
    <span className={"relative grid place-items-center overflow-hidden bg-gradient-to-br from-ink-700 via-ink-850 to-ink-950 " + className}>
      <span className="absolute inset-0 bg-[radial-gradient(60%_80%_at_80%_0%,rgba(220,184,120,0.18),transparent)]" />
      <Icon name={icon || "Scale"} size={56} className="relative text-gold/80" />
    </span>
  );
}

export const LIB_POS = ["object-left", "object-center", "object-right", "object-[30%_20%]", "object-[70%_80%]"] as const;
