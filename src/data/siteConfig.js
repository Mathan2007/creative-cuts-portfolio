export const siteConfig = {
  brand: "creative.cuts01",
  whatsappNumber: "917539988219",
  email: "mathansankar1208@gmail.com",
  instagram: "https://www.instagram.com/creative.cuts01/",
};

export function createWhatsAppLink(message) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, "");
  const recipient = /^[1-9]\d{7,14}$/.test(number) ? `${number}/` : "";
  return `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
}
