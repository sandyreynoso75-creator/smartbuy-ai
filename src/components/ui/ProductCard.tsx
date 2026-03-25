import React from 'react';
import { ExternalLink, Zap, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

interface ProductProps {
  id: string;
  title: string;
  price: number;
  discount: number;
  image: string;
  rating: number;
  reviews: number;
  views: number;
  isVerified: boolean;
  category: string;
  purity?: string;
  description?: string;
}

export const ProductCard = ({ product }: { product: ProductProps }) => {
  const finalPrice = product.price - (product.price * product.discount) / 100;
  
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] flex flex-col h-full">
      
      {/* Badge de Descuento / IA Verified */}
      <div className="absolute left-3 top-3 z-10 flex gap-2">
        <span className="flex items-center gap-1 rounded-full bg-cyan-500/20 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300 backdrop-blur-md border border-cyan-500/40">
          <Zap size={10} /> IA RECOMMENDED
        </span>
      </div>

      {/* Imagen con efecto de profundidad */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gradient-to-b from-transparent to-black/40 flex items-center justify-center mb-4">
        {product.image && product.image !== "/mock" ? (
          <img 
            src={product.image} 
            alt={product.title} 
            className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110 filter drop-shadow-xl"
          />
        ) : (
          <div className="h-full w-full rounded-lg bg-[url('https://m.media-amazon.com/images/I/61NAs2uM7+L._AC_SL1500_.jpg')] bg-contain bg-center bg-no-repeat p-4 transition-transform duration-500 group-hover:scale-110 opacity-90" />
        )}
      </div>

      {/* Info del Producto */}
      <div className="space-y-2 flex flex-col flex-grow">
        <h3 className="line-clamp-2 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
          {product.title}
        </h3>
        
        <p className="text-sm text-slate-400 line-clamp-2 leading-relaxed">
          {product.description || `Optimiza tu biología con este protocolo clinicamente analizado de ${product.category}.`}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div>
             <span className="text-[10px] text-slate-500 block uppercase tracking-widest font-bold mb-0.5">Inversión</span>
             <span className="text-2xl font-black text-white">${finalPrice.toFixed(2)}</span>
          </div>
          <Link 
            href={`/producto/${product.id}`}
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow-lg shadow-cyan-900/20 transition-all active:scale-95 flex items-center gap-2"
          >
            REVISAR OFERTA <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
