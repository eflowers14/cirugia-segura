import Image from "next/image";

type ProcedureImageProps = {
  src: string;
  alt: string;
  variant?: "card" | "detail";
};

export function ProcedureImage({
  src,
  alt,
  variant = "card",
}: ProcedureImageProps) {
  return (
    <div className={`procedure-image procedure-image--${variant}`}>
      <Image
        alt={alt}
        className="procedure-image__asset"
        fill
        sizes={variant === "card" ? "(max-width: 680px) 100vw, 33vw" : "(max-width: 680px) 100vw, 60vw"}
        src={src}
      />
    </div>
  );
}
