export const SITE_CONFIG = {
  name: "Leandro TV",
  whatsappNumber: "5547992733349",
  whatsappDisplay: "(47) 99273-3349",
  officialUrl: "https://leandrotv.com.br",
  monthlyPrice: "29,90",
};

export const getWhatsAppUrl = (message?: string) => {
  const defaultMsg = "Olá Leandro TV! Gostaria de atendimento.";
  const text = encodeURIComponent(message || defaultMsg);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
};
