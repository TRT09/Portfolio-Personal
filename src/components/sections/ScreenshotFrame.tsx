import Image from "next/image";
import { HiOutlinePhotograph } from "react-icons/hi";
import { cn } from "@/lib/utils";

const knownSizes: Record<string, { w: number; h: number }> = {
  "/projects/atlasops/mission-control.png": { w: 1024, h: 452 },
  "/projects/eocc-hq/mission-control.png": { w: 1024, h: 499 },
  "/projects/motion/site-hero.webp": { w: 2048, h: 1000 },
  "/projects/motion/gesture-demo.webp": { w: 1600, h: 1121 },
};

/**
 * Browser-style frame for a real product screenshot. Shows the full image at
 * its natural aspect ratio; falls back to a neutral placeholder without `src`.
 */
export function ScreenshotFrame({
  src,
  alt,
  label,
  className,
  priority,
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
}) {
  const size = (src && knownSizes[src]) || { w: 1024, h: 512 };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-hairline-strong bg-[#0d0d0f] shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)]",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-white/10" />
        <span className="h-2 w-2 rounded-full bg-white/10" />
        {label && (
          <span className="ml-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-faint">
            {label}
          </span>
        )}
      </div>
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={size.w}
          height={size.h}
          priority={priority}
          sizes="(max-width: 1100px) 100vw, 1100px"
          className="h-auto w-full"
        />
      ) : (
        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 text-ink-faint">
          <HiOutlinePhotograph size={28} />
          <span className="font-mono text-[11px]">{alt}</span>
        </div>
      )}
    </div>
  );
}
