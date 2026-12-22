import Image from "next/image";

export default function Photo({ src, alt, className, priority }: { src: string; alt: string; className: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}
