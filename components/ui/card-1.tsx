"use client"
import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface ReviewCardProps {
  name: string
  handle: string
  review: string
  imageUrl: string
  className?: string
}

const ReviewCard = React.forwardRef<HTMLDivElement, ReviewCardProps>(
  ({ name, handle, review, imageUrl, className }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "bg-card text-card-foreground border border-border rounded-2xl p-8 shadow-sm w-full",
          className
        )}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
        viewport={{ once: true, margin: "-60px" }}
        role="article"
        aria-labelledby="review-author"
        aria-describedby="review-content"
      >
        {/* Quote mark */}
        <p
          id="review-content"
          className="font-serif italic text-[17px] leading-relaxed text-foreground/90 mb-8"
        >
          &ldquo;{review}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <img
            src={imageUrl}
            alt={`Photo of ${name}`}
            className="w-11 h-11 rounded-full object-cover object-top grayscale"
          />
          <div>
            <h3
              id="review-author"
              className="font-sans font-semibold text-[14px] text-foreground"
            >
              {name}
            </h3>
            <p className="font-mono text-xs text-muted-foreground mt-0.5">{handle}</p>
          </div>
        </div>
      </motion.div>
    )
  }
)

ReviewCard.displayName = "ReviewCard"

export { ReviewCard }
