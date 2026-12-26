import Image from "next/image";

export function BrandMark() {
  return (
    <Image
      alt=""
      className="brand__mark"
      height={170}
      sizes="40px"
      src="/emblema.webp"
      width={160}
    />
  );
}
