import Image from "next/image";
import { cn } from "@/lib/utils";
import { logoTrim } from "@/lib/media";

/** Supplied logo (white background) always sits on a white tile — never raw over photos. */
export function LogoTile({ className, sizes = "56px" }: { className?: string; sizes?: string }) {
  return (
    <span className={cn("flex items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5", className)}>
      <Image
        src={logoTrim.src}
        alt={logoTrim.alt}
        width={logoTrim.width}
        height={logoTrim.height}
        sizes={sizes}
        className="h-full w-auto object-contain p-1.5"
      />
    </span>
  );
}
