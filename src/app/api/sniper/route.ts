import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { email, productId, currentPrice } = await req.json();

    if (!email || !productId) {
      return NextResponse.json({ error: 'Faltan campos requeridos (email o productId).' }, { status: 400 });
    }

    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes("tu_supabase_url_aqui")) {
      // Modo Mock
      console.log(`[Sniper Mode Mock] Alerta registrada para ${email} en el producto ${productId}`);
      return NextResponse.json({ success: true, message: 'Simulado exitosamente (No hay keys).' });
    }

    // Insertar el lead en la BD real
    const { error } = await supabase
      .from('price_alerts')
      .insert([
        { 
          email, 
          product_id: String(productId), 
          current_price: Number(currentPrice),
          target_price: Number(currentPrice) * 0.9 
        }
      ]);

    if (error) {
      console.error('Supabase Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('API Error /sniper:', error);
    return NextResponse.json({ error: 'Fallo fatal en el backend: ' + error.message }, { status: 500 });
  }
}
