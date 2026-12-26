const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

export const site = {
  name: "Cirugía Segura",
  location: "Ecuador",
  url: "https://cirugia-segura-flores.vercel.app",
  description:
    "Información clara sobre procedimientos y cirugías. Conoce el catálogo de referencia de Cirugía Segura.",
};

export function getWhatsAppHref(message = "Hola, quisiera más información.") {
  const text = encodeURIComponent(message);

  return whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}
