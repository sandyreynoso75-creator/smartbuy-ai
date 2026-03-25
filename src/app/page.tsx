import { ProductCard } from "@/components/ui/ProductCard";
import { Brain, Moon, Dumbbell, Apple } from "lucide-react";

const MOCK_PRODUCTS = [
  { id: "1", title: "Panel de Luz Roja Pro Clínico", price: 249.00, discount: 0, image: "https://m.media-amazon.com/images/I/61NAs2uM7+L._AC_SL1500_.jpg", rating: 4.9, reviews: 128, views: 45, isVerified: true, category: "Recovery", purity: "Clase II FDA", description: "Optimiza la función mitocondrial y reduce la inflamación sistémica en sesiones de 10 min." },
  { id: "2", title: "Smart Ring Ultrahuman Air", price: 349.00, discount: 0, image: "https://m.media-amazon.com/images/I/61H42z8Y3IL._AC_SL1500_.jpg", rating: 4.7, reviews: 2000, views: 120, isVerified: true, category: "Sleep", purity: "Top Rated", description: "Monitor biométrico de metabolismo, sueño profundo y recuperación HRV en tiempo real." },
  { id: "3", title: "Colágeno Péptidos Tipo 1, 2, 3", price: 45.90, discount: 10, image: "https://m.media-amazon.com/images/I/71YyO343RmL._AC_SL1500_.jpg", rating: 4.8, reviews: 342, views: 82, isVerified: true, category: "Nutrition", purity: "99.8% Pureza", description: "Soporte articular y antienvejecimiento celular. Absorción máxima garantizada." },
  { id: "4", title: "Gafas Protectoras Anti-Blue Light", price: 45.00, discount: 15, image: "https://m.media-amazon.com/images/I/61mQJ2Y9M3L._AC_SL1500_.jpg", rating: 4.5, reviews: 531, views: 12, isVerified: false, category: "Sleep", purity: "Anti-Blue Light", description: "Bloqueo extremo de luz azul al 99% para proteger tu ritmo circadiano y activar melatonina." },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="mb-14 rounded-[2.5rem] relative overflow-hidden p-10 md:p-14 text-center bg-[#050505] will-change-transform shadow-[0_0_40px_rgba(0,0,0,0.6)] border border-white/5 overflow-hidden">
        <div className="absolute inset-0 transition-opacity bg-[url('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-luminosity" />
        <div className="relative z-10 mx-auto max-w-3xl">
          <span className="mb-4 inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-400">
            Inteligencia Creadora
          </span>
          <h1 className="mb-6 text-4xl font-black tracking-tighter sm:text-6xl lg:text-7xl text-white text-balance drop-shadow-2xl">
            Optimiza tu Biología: <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500">Analizado por IA.</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg font-light text-neutral-300">
            El laboratorio virtual para el biohacker moderno. Descubre las herramientas validadas por la ciencia para extender tu esperanza de vida.
          </p>
        </div>
      </div>

      {/* Pilares (Categorías redondas) */}
      <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { name: "Sueño", icon: Moon, color: "text-indigo-400", bg: "group-hover:bg-indigo-500/10", shadow: "group-hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]" },
          { name: "Nutrición", icon: Apple, color: "text-emerald-400", bg: "group-hover:bg-emerald-500/10", shadow: "group-hover:shadow-[0_0_20px_rgba(52,211,153,0.2)]" },
          { name: "Recuperación", icon: Dumbbell, color: "text-rose-400", bg: "group-hover:bg-rose-500/10", shadow: "group-hover:shadow-[0_0_20px_rgba(251,113,133,0.2)]" },
          { name: "Mente", icon: Brain, color: "text-cyan-400", bg: "group-hover:bg-cyan-500/10", shadow: "group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]" },
        ].map(pillar => (
          <div key={pillar.name} className={`flex flex-col items-center justify-center py-8 glass rounded-[2rem] transition-all cursor-pointer group border-white/5 hover:border-white/10 ${pillar.bg}`}>
            <div className={`mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-gradient-to-b from-[#1a1a1a] to-[#111] shadow-inner border border-white/5 transition-transform duration-500 group-hover:scale-110 ${pillar.color} ${pillar.shadow}`}>
              <pillar.icon className="h-8 w-8" strokeWidth={1.5} />
            </div>
            <span className="text-sm font-bold uppercase tracking-widest text-neutral-300 group-hover:text-white transition-colors">{pillar.name}</span>
          </div>
        ))}
      </div>

      {/* Grid de Productos Categoria Principal */}
      <section>
        <div className="mb-8 flex items-center justify-between border-b border-white/5 pb-5">
           <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
             Top Protocolos IA
           </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {MOCK_PRODUCTS.map(p => <ProductCard key={p.id} product={p as any} />)}
        </div>
      </section>
    </main>
  );
}
