"use client"
import { RefObject, useEffect, useId, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

interface AnimatedBeamProps {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
  curvature?: number
  reverse?: boolean
  duration?: number
  delay?: number
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  startXOffset?: number
  startYOffset?: number
  endXOffset?: number
  endYOffset?: number
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 2,
  delay = 0,
  pathColor = "var(--border)",
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor = "var(--primary)",
  gradientStopColor = "var(--muted-foreground)",
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}: AnimatedBeamProps) {
  const id = useId()
  const shouldReduceMotion = useReducedMotion()
  const [pathD, setPathD] = useState("")
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const fromRect = fromRef.current.getBoundingClientRect()
        const toRect = toRef.current.getBoundingClientRect()

        const svgW = containerRect.width
        const svgH = containerRect.height
        setSvgDimensions({ width: svgW, height: svgH })

        const startX = fromRect.left - containerRect.left + fromRect.width / 2 + startXOffset
        const startY = fromRect.top - containerRect.top + fromRect.height / 2 + startYOffset
        const endX = toRect.left - containerRect.left + toRect.width / 2 + endXOffset
        const endY = toRect.top - containerRect.top + toRect.height / 2 + endYOffset

        const controlY = startY - curvature
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
        setPathD(d)
      }
    }

    const resizeObserver = new ResizeObserver(updatePath)
    if (containerRef.current) resizeObserver.observe(containerRef.current)
    updatePath()
    return () => resizeObserver.disconnect()
  }, [containerRef, fromRef, toRef, curvature, startXOffset, startYOffset, endXOffset, endYOffset])

  return (
    <svg
      fill="none"
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none absolute left-0 top-0 transform-gpu stroke-2 ${className ?? ""}`}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
    >
      <defs>
        <linearGradient
          id={`${id}-grad`}
          gradientUnits="userSpaceOnUse"
          x1={reverse ? "100%" : "0%"}
          x2={reverse ? "0%" : "100%"}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" offset="0%" />
          <stop stopColor={gradientStartColor} offset="30%" />
          <stop stopColor={gradientStopColor} offset="70%" />
          <stop stopColor={gradientStopColor} stopOpacity="0" offset="100%" />
        </linearGradient>
      </defs>
      <path d={pathD} stroke={pathColor} strokeWidth={pathWidth} strokeOpacity={pathOpacity} fill="none" />
      <motion.path
        d={pathD}
        stroke={`url(#${id}-grad)`}
        strokeWidth={pathWidth}
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0, pathOffset: 1 }}
        animate={{ pathLength: 0.2, pathOffset: shouldReduceMotion ? 0 : (reverse ? 1 : 0) }}
        transition={shouldReduceMotion ? { duration: 0 } : {
          pathLength: { delay, duration, ease: "linear", repeat: Infinity },
          pathOffset: { delay, duration, ease: "linear", repeat: Infinity },
        }}
      />
    </svg>
  )
}
