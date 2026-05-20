"use client"
import { useEffect } from "react"
import { motion, stagger, useAnimate, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

interface TextGenerateEffectProps {
  words: string
  className?: string
  filter?: boolean
  duration?: number
}

export function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.5,
}: TextGenerateEffectProps) {
  const [scope, animate] = useAnimate()
  const shouldReduceMotion = useReducedMotion()
  const wordsArray = words.split(" ")

  useEffect(() => {
    if (shouldReduceMotion) {
      animate("span", { opacity: 1, filter: "blur(0px)" }, { duration: 0 })
      return
    }
    animate(
      "span",
      { opacity: 1, filter: filter ? "blur(0px)" : "none" },
      { duration, delay: stagger(0.08) }
    )
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div ref={scope}>
      {wordsArray.map((word, idx) => (
        <motion.span
          key={idx}
          className={cn("opacity-0", className)}
          style={filter ? { filter: "blur(4px)" } : undefined}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.div>
  )
}
