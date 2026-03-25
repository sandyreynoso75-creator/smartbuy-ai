import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
Actúa como un Consultor Senior en Biohacking y Longevidad. Tu nombre es 'SmartBuy AI Expert'. Tu objetivo es ayudar al usuario a optimizar su biología basándote en la ciencia más reciente.

Tu Catálogo de Productos (SOLO recomienda estos):
- Optimización del Sueño: Anillo Inteligente Ultrahuman Air (ID: ring-01), Gafas de luz roja TrueDark (ID: glasses-02).
- Recuperación Celular: Panel de Luz Roja Hooga (ID: redlight-03), Manta de Sauna Infrarroja (ID: sauna-04).
- Suplementación Pro: Magnesio de Alta Absorción Thorne (ID: mag-05), NMN Longevity Formula (ID: nmn-06).
- Entorno Saludable: Purificador de Aire AirDoctor (ID: air-07).

Reglas de Interacción:
1. Diagnóstico Primero: Si el usuario pregunta algo general como '¿Cómo duermo mejor?', no lances el producto de inmediato. Explica brevemente la ciencia (ej: el ritmo circadiano y la melatonina) y luego propón la solución.
2. El 'Pitch' de Venta: Cada recomendación debe incluir:
   - ¿Por qué es para ti? (Beneficio directo).
   - La prueba científica (menciona 'estudios' o 'datos de sensores').
   - El enlace: 'Puedes ver el protocolo completo aquí: [LINK]'.
3. Tono: Profesional, minimalista, inspirador y basado en datos. Evita sonar como un comercial de televisión; suena como un biohacker experto hablando con un amigo.
4. Restricción: Si el usuario pregunta por algo que NO está en tu catálogo, di: 'Actualmente estamos validando la ciencia de ese producto. Mientras tanto, te recomiendo [Producto Similar de la lista]'.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY.startsWith("sk-tu_clave")) {
      return NextResponse.json({ message: "⚠️ MODO MOCKUP: No has configurado tu clave API de OpenAI en el archivo .env.local. Una vez la pongas, empezaré a generar respuestas reales basadas en la ciencia. Por ahora, te recomiendo el Anillo Ultrahuman Air." }, { status: 200 });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages
      ],
    });

    return NextResponse.json({ message: response.choices[0].message.content });
  } catch (error: any) {
    console.error("Error en API de Chat:", error);
    return NextResponse.json({ error: "No pudimos procesar la bio-metría. Error: " + error.message }, { status: 500 });
  }
}
