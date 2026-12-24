import { getWhatsAppHref } from "@/lib/site";

type WhatsAppLinkProps = {
  className?: string;
  label?: string;
};

export function WhatsAppLink({
  className = "button button--whatsapp",
  label = "Escríbenos por WhatsApp",
}: WhatsAppLinkProps) {
  return (
    <a
      className={className}
      href={getWhatsAppHref()}
      rel="noreferrer"
      target="_blank"
    >
      <span aria-hidden="true">↗</span>
      {label}
    </a>
  );
}
