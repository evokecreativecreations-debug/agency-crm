import Image from "next/image";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, inverse = false }: { compact?: boolean; inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Image src="/brand/symbol.svg" alt="" width={36} height={36} unoptimized className="h-9 w-9 shrink-0 rounded-lg" />
      {!compact && <span className={cn("text-lg font-semibold tracking-tight", inverse ? "text-white" : "text-ink")}>EvokeFlow<span className={cn("ml-1.5 text-[10px] font-medium tracking-widest", inverse ? "text-white/60" : "text-slate")}>CRM</span></span>}
    </span>
  );
}
