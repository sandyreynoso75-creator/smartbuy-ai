"use client";

import { useState } from "react";
import { Crosshair, CheckCircle2, BellRing } from "lucide-react";

export function SniperModeForm({ productId, currentPrice }: { productId: string, currentPrice: number }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const targetPrice = currentPrice * 0.9;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !productId) return;
    
    try {
      const res = await fetch('/api/sniper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, productId, currentPrice })
      });
      
      if (res.ok) {
        setSubscribed(true);
      }
    } catch (error) {
      console.error('Error al activar Sniper Mode', error);
    }
  };

  if (subscribed) {
    return (
      <div className="flex items-center space-x-4 rounded-[1.5rem] border border-cyan-500/30 bg-cyan-500/10 p-6 backdrop-blur-md">
        <CheckCircle2 className="h-8 w-8 text-cyan-400 shrink-0" />
        <div>
          <h4 className="font-bold text-white text-lg tracking-tight">Vigilancia Activada</h4>
          <p className="text-sm text-neutral-300 mt-1">Te notificaremos cuando el costo baje a <strong className="text-white">${targetPrice.toFixed(2)}</strong>.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative overflow-hidden rounded-[1.5rem] p-[1px] group">
       {/* Neon Border Effect */}
       <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/50 via-indigo-500/50 to-violet-500/50 opacity-50 group-hover:opacity-100 transition-opacity duration-500 rounded-[1.5rem]" />
       
       <div className="relative h-full w-full bg-[#0a0a0a] rounded-[calc(1.5rem-1px)] p-6 sm:p-8 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#111] to-[#222] shadow-[0_0_15px_rgba(0,0,0,0.5)] border border-white/5 group-hover:scale-110 transition-transform duration-300">
            <BellRing className="h-6 w-6 text-cyan-400" />
          </div>
          <h4 className="font-black text-white text-xl tracking-tight mb-2">¿Esperando una rebaja?</h4>
          <p className="mb-8 text-sm text-neutral-400 font-light max-w-sm">
            Nuestros algoritmos monitorean el precio 24/7. Deja tu email y te avisaremos si cae por debajo de <strong className="text-white font-bold">${targetPrice.toFixed(2)}</strong>.
          </p>
          <div className="flex w-full flex-col lg:flex-row items-stretch lg:items-center gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              className="w-full flex-1 rounded-xl border border-white/10 bg-[#111] px-5 py-3.5 text-sm font-medium text-white placeholder-neutral-500 focus:border-cyan-500/50 focus:bg-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-inner"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-white px-8 py-3.5 text-sm font-black text-black transition-all hover:bg-cyan-400 hover:text-black active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)]"
            >
              Vigilar Producto
            </button>
          </div>
       </div>
    </form>
  );
}
