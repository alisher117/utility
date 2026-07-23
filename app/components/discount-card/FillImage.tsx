import Image from "next/image";

type FillImageProps = {
  src: string;
  alt: string;
  className: string;
  sizes?: string;
  preload?: boolean;
  imgClassName?: string;
};


export function FillImage({
  src,
  alt,
  className,
  sizes = "100px",
  preload = false,
  imgClassName = "object-contain",
}: FillImageProps) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={imgClassName}
      />
    </span>
  );
}
