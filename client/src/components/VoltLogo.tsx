/**
 * Gridline Verde / Swiss industrial editorial / warm ivory + ink + Volt Lime /
 * asymmetric grid / Voltline annotations / Space Grotesk + DM Sans.
 */
import { cn } from "@/lib/utils";

type VoltLogoProps = {
  className?: string;
  markClassName?: string;
  showWordmark?: boolean;
};

export function VoltLogo({ className, markClassName, showWordmark = true }: VoltLogoProps) {
  return (
    <div className={cn("volt-logo", className)} aria-label="VoltGrid Energy">
      <svg className={cn("volt-logo__mark", markClassName)} viewBox="0 0 44 44" role="img" aria-hidden="true">
        <path d="M7 10h16L17 18h15L12 36l5-12H7l8-8H7z" fill="currentColor" />
        <path d="M29 8h8v28h-8z" fill="currentColor" opacity="0.28" />
        <path d="M7 7h30v3H7z" fill="currentColor" opacity="0.72" />
      </svg>
      {showWordmark ? (
        <span className="volt-logo__type">
          <span>VOLTGRID</span>
          <small>ENERGY SYSTEMS</small>
        </span>
      ) : null}
    </div>
  );
}
