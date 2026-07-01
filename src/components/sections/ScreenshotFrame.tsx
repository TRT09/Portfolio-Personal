import { cn } from "@/lib/utils";
import Image from "next/image";
import { HiOutlinePhotograph } from "react-icons/hi";

/**
 * Renders a real screenshot if `src` is provided (e.g. "/projects/atlasops/mission-control.png"
 * placed in /public), otherwise renders a clean placeholder frame so the layout
 * still looks intentional before screenshots are added.
 */
export function ScreenshotFrame({
  src,
  alt,
  label,
  className,
  aspect = "16/10",
}: {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  aspect?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-hairline-strong bg-paper-raised shadow-[0_30px_70px_-40px_rgba(11,14,20,0.25)]",
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-hairline px-4 py-2.5">
        <span className="h-2 w-2 rounded-full bg-alert/50" />
        <span className="h-2 w-2 rounded-full bg-amber/50" />
        <span className="h-2 w-2 rounded-full bg-signal-bright/60" />
        {label && (
          <span className="ml-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-ink-faint">
            {label}
          </span>
        )}
      </div>
      <div className="relative w-full" style={{ aspectRatio: aspect }}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[repeating-linear-gradient(135deg,rgba(11,14,20,0.025)_0px,rgba(11,14,20,0.025)_1px,transparent_1px,transparent_12px)] text-ink-faint">
            <HiOutlinePhotograph size={28} />
            <span className="font-mono text-[11px]">
              TODO: add screenshot — {alt}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
