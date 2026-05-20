import type { CSSProperties } from "react"

type Intensity = "dramatic" | "strong" | "medium" | "subtle"
type Position = "top" | "bottom" | "center" | "left" | "right" | "sides"

type GradientGlowProps = {
  intensity?: Intensity
  position?: Position
  className?: string
}

const opacityMap: Record<Intensity, number> = {
  dramatic: 0.58,
  strong: 0.22,
  medium: 0.14,
  subtle: 0.09,
}

const sizeMap: Record<Intensity, string> = {
  dramatic: "800px",
  strong: "700px",
  medium: "550px",
  subtle: "440px",
}

export function GradientGlow({
  intensity = "subtle",
  position = "bottom",
  className,
}: GradientGlowProps) {
  const opacity = opacityMap[intensity]

  // Side-bloom variant: two large ellipses anchored to left/right edges
  if (position === "sides") {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
        style={{
          background: [
            `radial-gradient(ellipse 52% 92% at -4% 50%, rgba(255,126,61,${opacity}) 0%, transparent 68%)`,
            `radial-gradient(ellipse 52% 92% at 104% 50%, rgba(255,126,61,${opacity}) 0%, transparent 68%)`,
          ].join(", "),
        }}
      />
    )
  }

  const size = sizeMap[intensity]

  const posStyle: CSSProperties =
    position === "top"
      ? { top: 0, left: "50%", transform: "translateX(-50%)" }
      : position === "center"
        ? { top: "50%", left: "50%", transform: "translate(-50%, -50%)" }
        : position === "left"
          ? { top: "50%", left: 0, transform: "translateY(-50%)" }
          : position === "right"
            ? { top: "50%", right: 0, transform: "translateY(-50%)" }
            : { bottom: 0, left: "50%", transform: "translateX(-50%)" }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute ${className ?? ""}`}
      style={{
        ...posStyle,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, rgba(255,126,61,${opacity}) 0%, transparent 70%)`,
      }}
    />
  )
}
