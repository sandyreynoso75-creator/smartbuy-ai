import { ShieldCheck, Flame } from "lucide-react";

export function SocialProof({ views, isVerified }: { views: number, isVerified: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {isVerified && (
        <span className="flex items-center space-x-1 rounded-md bg-[#1a1a1a] border border-[#333] px-2 py-0.5 text-[10px] font-medium text-emerald-400 uppercase tracking-wider">
          <ShieldCheck className="h-3 w-3" />
          <span>Protocolo Verificado</span>
        </span>
      )}
      {views > 20 && (
        <span className="flex items-center space-x-1 text-xs text-rose-500 font-medium">
          <Flame className="h-3 w-3 animate-pulse" />
          <span>{views} buscando ahora</span>
        </span>
      )}
    </div>
  );
}
