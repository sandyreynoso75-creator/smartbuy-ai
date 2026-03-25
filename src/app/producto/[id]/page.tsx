import { ReviewsSummary } from "@/components/ai/ReviewsSummary";
import { SocialProof } from "@/components/ui/SocialProof";
import { ArrowLeft, ExternalLink, ShieldAlert, Sparkles, ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { SniperModeForm } from "@/components/ui/SniperModeForm";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const productId = resolvedParams.id;
  
  // MOCK DATA
  const product = {
    id: productId,
    title: "Panel de Terapia de Luz Roja (Red Light) Clínico - Mejora Mitocondrial",
    price: 299,
    discount: 15,
    description: "La terapia de luz roja penetra profundamente en la piel y el tejido muscular, estimulando la producción de ATP mitocondrial para una recuperación más rápida, mejor calidad de sueño y optimización del colágeno celular. Diseño libre de parpadeo (flicker-free) y baja emisión de campos electromagnéticos (EMF).",
    rating: 4.9,
    reviews: 128,
    views: 89,
    isVerified: true,
  };

  const finalPrice = product.price - (product.price * product.discount) / 100;

  if (productId !== "1" && productId !== "2" && productId !== "3" && productId !== "4" && productId !== "5" && productId !== "6") {
    return notFound();
  }

  return (
    <>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 pb-40">
        <Link href="/" className="mb-10 inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al Dashboard</span>
        </Link>

        {/* Top Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_1fr]">
          {/* Carrusel del Producto */}
          <div className="flex flex-col space-y-4">
            <div className="relative flex aspect-square overflow-hidden rounded-[2.5rem] bg-[#050505] p-2 border border-white/5 shadow-2xl group">
               {/* Mock Image Wrapper */}
               <div className="relative h-full w-full rounded-[2rem] bg-gradient-to-tr from-[#111] to-[#1a1a1a] flex items-center justify-center overflow-hidden">
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550005973-e4c1de35f0ac?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity hover:opacity-100 transition-opacity duration-700 hover:scale-105" />
               </div>
               {product.discount > 0 && (
                 <span className="absolute left-8 top-8 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md px-4 py-1.5 text-xs font-black tracking-widest text-cyan-400">
                   AHORRA {product.discount}%
                 </span>
               )}
               
               {/* Carro Controls */}
               <button className="absolute left-6 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 hover:bg-white hover:text-black shadow-xl">
                 <ChevronLeft className="h-6 w-6" />
               </button>
               <button className="absolute right-6 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full bg-black/50 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 hover:bg-white hover:text-black shadow-xl">
                 <ChevronRight className="h-6 w-6" />
               </button>
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map(th => (
                 <div key={th} className={`aspect-square rounded-[1.5rem] bg-[#111] cursor-pointer border ${th === 1 ? 'border-cyan-500' : 'border-white/5'} hover:border-white/20 transition-colors flex items-center justify-center overflow-hidden p-1`}>
                   <div className="w-full h-full bg-gradient-to-br from-[#1a1a1a] to-[#222] rounded-xl"></div>
                 </div>
               ))}
            </div>
          </div>

          {/* Info del Producto */}
          <div className="flex flex-col justify-start py-4">
            <SocialProof views={product.views} isVerified={product.isVerified} />
            
            <h1 className="mt-8 text-4xl font-black tracking-tighter text-white sm:text-5xl leading-[1.05] mb-8">
              {product.title}
            </h1>
            
            <div className="mb-10 flex items-baseline space-x-4 border-b border-white/5 pb-10">
              <span className="text-6xl font-black tracking-tighter text-white">${finalPrice.toFixed(2)}</span>
              {product.discount > 0 && (
                <span className="text-2xl font-bold text-neutral-600 line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>

            <p className="text-lg leading-relaxed text-neutral-300 font-light mb-12">
              {product.description}
            </p>

            {/* Desktop Sniper */}
            <div className="hidden lg:block space-y-6">
              <SniperModeForm productId={product.id} currentPrice={product.price} />
            </div>
          </div>
        </div>

        {/* Mobile Sniper */}
        <div className="mt-12 lg:hidden">
          <SniperModeForm productId={product.id} currentPrice={product.price} />
        </div>

        {/* Secciones de IA */}
        <div className="mt-28">
          <ReviewsSummary 
            positive={[
              "Mejora un 15% el sueño REM verificado biométricamente",
              "100% libre de parpadeos (flicker-free) y emisiones EMF nulas",
              "Diseño modular ampliable certificado por la FDA (Clase II)"
            ]}
            negative={[
              "La intensidad requiere uso estricto de gafas incluidas",
              "Soporte de montaje motorizado se vende por separado",
              "Precio premium frente a marcas blancas genéricas"
            ]}
          />
        </div>

        {/* Comparador Automático Up-sell */}
        <div className="mt-16 rounded-[2.5rem] border border-white/5 bg-[#0a0a0a] p-8 lg:p-14 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity duration-700 pointer-events-none">
             <Sparkles className="h-48 w-48 text-cyan-500" />
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Comparativa de Longevidad Protocol</h3>
            <p className="text-neutral-400 mb-10 max-w-2xl leading-relaxed text-lg font-light">
              Nuestra IA detectó una alternativa de grado médico con un <strong className="text-cyan-400 font-bold tracking-wide border border-cyan-500/30 bg-cyan-900/20 px-2 py-0.5 rounded-md">25% más de densidad de irradiación</strong>.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[2rem] border border-cyan-500/30 bg-cyan-500/10 p-6 backdrop-blur-xl">
               <div className="flex items-center space-x-6 w-full">
                 <div className="h-24 w-24 rounded-[1.5rem] bg-gradient-to-br from-[#111] to-[#222] border border-white/10 shrink-0 shadow-inner"></div>
                 <div>
                   <h4 className="text-xl font-black text-white mb-2 tracking-tight">Panel Clínico Ultra PRO Max (Serie 2026)</h4>
                   <div className="flex flex-wrap items-center gap-2">
                     <span className="rounded-md bg-emerald-500/20 px-2.5 py-1 text-xs font-bold text-emerald-400 uppercase tracking-widest border border-emerald-500/10">Mejor Valor Científico</span>
                     <span className="text-sm font-light text-neutral-400">Irradiancia 150mW/cm²</span>
                   </div>
                 </div>
               </div>
               <button className="w-full sm:w-auto shrink-0 rounded-[1.25rem] bg-white px-8 py-4 text-base font-black text-black transition-all hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] active:scale-95 shadow-xl">
                 Analizar Oferta 
               </button>
            </div>
          </div>
        </div>
      </main>

      {/* Sticky Footer CTA */}
      <div className="fixed bottom-0 left-0 w-full z-40 bg-[#050505]/80 backdrop-blur-2xl border-t border-white/5 pt-4 pb-6 px-4 shadow-[0_-20px_40px_rgba(0,0,0,0.5)] transform transition-transform duration-500 translate-y-0">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
           <div className="hidden sm:flex items-center space-x-5">
             <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-[#111] to-[#222] border border-white/10 shadow-inner"></div>
             <div>
               <h4 className="font-bold text-white tracking-tight line-clamp-1">{product.title}</h4>
               <div className="flex items-center space-x-3 mt-1">
                 <p className="text-cyan-400 font-black text-xl leading-none">${finalPrice.toFixed(2)}</p>
                 <span className="flex items-center space-x-1 rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 uppercase">
                    <ShieldAlert className="h-3 w-3 mr-1" />
                    En Stock
                 </span>
               </div>
             </div>
           </div>
           
           <a 
             href="#"
             className="w-full sm:w-auto flex items-center justify-center space-x-3 rounded-[1.25rem] bg-white px-12 py-4 text-lg font-black text-black transition-all hover:bg-neutral-200 active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.15)] group"
           >
             <ShoppingCart className="h-5 w-5 transition-transform group-hover:scale-110" />
             <span>Ver Oferta en Amazon</span>
           </a>
        </div>
      </div>
    </>
  );
}
