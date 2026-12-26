const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

export const site = {
  name: "Cirugía Segura",
  doctor: "Dr. Msc. Enrique Flores",
  slogan: "Cirugía precisa, recuperación segura.",
  location: "Ecuador",
  url: "https://cirugia-segura-flores.vercel.app",
  description:
    "Cirugía precisa, recuperación segura. Información clara sobre procedimientos y cirugías con el Dr. Msc. Enrique Flores en Ecuador.",
};

export function getWhatsAppHref(message = "Hola, quisiera más información.") {
  const text = encodeURIComponent(message);

  return whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}
