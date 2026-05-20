export function RecognitoBackground() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Left bloom — multiple layered gradients for organic shape */}
      <div
        className="absolute top-0 -left-[15%] w-[70%] h-full"
        style={{
          background: `
            radial-gradient(ellipse 50% 70% at 30% 50%,
              #ff4500 0%,
              #ff6a1a 15%,
              #d94818 30%,
              #8b1a00 45%,
              transparent 65%
            ),
            radial-gradient(ellipse 40% 60% at 20% 80%,
              #ff5722 0%,
              #c43d18 25%,
              transparent 55%
            ),
            radial-gradient(ellipse 35% 50% at 35% 25%,
              #ff8c42 0%,
              transparent 50%
            )
          `,
          filter: 'blur(55px)',
          opacity: 0.9,
          mixBlendMode: 'screen',
        }}
      />

      {/* Right bloom — different shape for asymmetry */}
      <div
        className="absolute top-0 -right-[10%] w-[65%] h-full"
        style={{
          background: `
            radial-gradient(ellipse 50% 70% at 70% 50%,
              #ff5722 0%,
              #ff7e3d 18%,
              #c43d18 35%,
              #8b1a00 50%,
              transparent 70%
            ),
            radial-gradient(ellipse 40% 55% at 85% 75%,
              #ff6a1a 0%,
              #d94818 25%,
              transparent 55%
            ),
            radial-gradient(ellipse 30% 45% at 75% 20%,
              #ff9a5c 0%,
              transparent 50%
            )
          `,
          filter: 'blur(60px)',
          opacity: 0.85,
          mixBlendMode: 'screen',
        }}
      />

      {/* Subtle vertical light streaks for atmospheric depth */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          background: `
            repeating-linear-gradient(
              90deg,
              transparent 0px,
              transparent 100px,
              rgba(180, 200, 220, 0.5) 100px,
              rgba(180, 200, 220, 0.5) 101px,
              transparent 101px,
              transparent 200px
            )
          `,
          maskImage:
            'radial-gradient(ellipse at center, black 30%, transparent 70%)',
        }}
      />

      {/* Central darkness vignette — keeps content readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 45% 65% at center, rgba(10, 10, 10, 0.75) 0%, rgba(10, 10, 10, 0.3) 40%, transparent 75%)',
        }}
      />

      {/* Top fade — keeps nav clean */}
      <div
        className="absolute top-0 left-0 right-0 h-[200px]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10, 10, 10, 0.9) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
