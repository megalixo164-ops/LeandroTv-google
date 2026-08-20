// JSON-LD Schema generators for technical SEO Top 01 Google ranking

export const siteMetadata = {
  title: "Leandro TV — Assinar IPTV Barato e Teste IPTV Grátis",
  description: "Servidor IPTV HD e 4K sem travamentos por apenas R$29,90/mês. Teste grátis de 1 hora sem cartão de crédito.",
  url: "https://leandrotv.com.br",
  siteName: "Leandro TV",
  price: "29.90",
  currency: "BRL",
  whatsappNumber: "5547992733349",
};

export const generateFaqSchema = (faqs: { question: string; answer: string }[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
};

export const generateProductSchema = () => {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Plano Mensal VIP Leandro TV",
    "image": "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80",
    "description": "Plano de assinatura IPTV com mais de 180.000 conteúdos, grade de canais abertos e fechados em 4K, futebol ao vivo sem atraso e suporte 24h.",
    "brand": {
      "@type": "Brand",
      "name": "Leandro TV"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://leandrotv.com.br/#precos",
      "priceCurrency": "BRL",
      "price": "29.90",
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1482"
    }
  };
};
