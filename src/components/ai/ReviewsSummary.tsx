import { BrainCircuit, Check, X } from "lucide-react";

interface ReviewsSummaryProps {
  positive: string[];
  negative: string[];
}

export function ReviewsSummary({ positive, negative }: ReviewsSummaryProps) {
  return (
    <div className="rounded-[2rem] border border-blue-500/20 bg-[#060b19] p-8 lg:p-12 shadow-[0_0_40px_rgba(59,130,246,0.05)] relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-500/10 blur-[80px] pointer-events-none" />
      
      <div className="relative z-10">
        <div className="mb-8 flex items-center space-x-3 border-b border-blue-500/10 pb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 border border-blue-500/30 text-blue-400 shadow-inner">
            <BrainCircuit className="h-6 w-6" />
          </div>
          <h3 className="text-3xl font-black tracking-tight text-white">
            Análisis de Consenso Global
          </h3>
        </div>

        <p className="text-neutral-300 font-light mb-10 text-lg leading-relaxed max-w-3xl">
          Por qué la <strong className="text-blue-400 font-bold tracking-wide">Inteligencia Artificial</strong> recomienda este protocolo basado en la disección de miles de estudios científicos y reviews clínicas independientes:
        </p>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Pros */}
          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-[#fafafa] flex items-center">
              <span className="w-8 h-[2px] bg-white/20 mr-3"></span>
              Lo que la ciencia valida
            </h4>
            <ul className="space-y-4">
              {positive.map((item, i) => (
                <li key={i} className="flex items-start bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-5 hover:bg-emerald-500/10 transition-colors">
                  <div className="mr-5 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <span className="leading-relaxed text-sm font-medium text-neutral-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div className="space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-[#fafafa] flex items-center">
              <span className="w-8 h-[2px] bg-white/20 mr-3"></span>
              Puntos de fricción
            </h4>
            <ul className="space-y-4">
              {negative.map((item, i) => (
                <li key={i} className="flex items-start bg-rose-500/5 border border-rose-500/10 rounded-2xl p-5 hover:bg-rose-500/10 transition-colors">
                  <div className="mr-5 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 shadow-[0_0_10px_rgba(244,63,94,0.2)]">
                    <X className="h-4 w-4 stroke-[3]" />
                  </div>
                  <span className="leading-relaxed text-sm font-medium text-neutral-200">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
