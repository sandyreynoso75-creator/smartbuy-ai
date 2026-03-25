/**
 * SmartBuy AI - Módulo de Amazon Product Advertising API (PA-API 5.0)
 * 
 * NOTA DE PRODUCCIÓN: Para usar la API real de Amazon necesitas 3 ventas verificadas
 * para que habiliten tus credenciales. Mientras tanto, usamos estas funciones
 * como Adaptadores / Mocks que nutrirán la UI.
 */

const AMAZON_PARTNER_TAG = process.env.NEXT_PUBLIC_AMAZON_TAG || 'tu_tag_afiliado-20';

export interface AmazonProduct {
  asin: string;
  title: string;
  price: number;
  discount: number;
  imageUrl: string;
  affiliateUrl: string;
}

/**
 * Obtiene los detalles en tiempo real de un producto vía su ASIN (ID de Amazon)
 */
export async function getAmazonProduct(asin: string): Promise<AmazonProduct> {
  // Lógica real de PA-API (GetItems endpoint) iría aquí:
  // fetch('https://webservices.amazon.com/paapi5/getitems', { ... })
  
  console.log(`[Amazon API Mock] Fetching ASIN: ${asin}`);
  
  return {
    asin,
    title: "Producto de Longevidad (Datos desde Amazon)",
    price: 299.00,
    discount: 10,
    imageUrl: "/mock-amazon-image.jpg",
    affiliateUrl: `https://www.amazon.com/dp/${asin}?tag=${AMAZON_PARTNER_TAG}`
  };
}

/**
 * Busca productos tendencia por palabra clave usando la API de afiliados
 */
export async function searchTrendingProducts(keyword: string): Promise<AmazonProduct[]> {
  // Lógica real PA-API (SearchItems endpoint)
  console.log(`[Amazon API Mock] SearchItems para keyword: ${keyword}`);

  return [
    {
      asin: "B0MOCK123",
      title: `Tendencia en ${keyword} #1`,
      price: 199.50,
      discount: 5,
      imageUrl: "/mock-amazon-1.jpg",
      affiliateUrl: `https://www.amazon.com/dp/B0MOCK123?tag=${AMAZON_PARTNER_TAG}`
    },
    {
      asin: "B0MOCK456",
      title: `Tendencia en ${keyword} #2`,
      price: 45.00,
      discount: 15,
      imageUrl: "/mock-amazon-2.jpg",
      affiliateUrl: `https://www.amazon.com/dp/B0MOCK456?tag=${AMAZON_PARTNER_TAG}`
    }
  ];
}
