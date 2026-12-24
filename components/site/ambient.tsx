export function AmbientField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div
        className="drift absolute -top-56 left-1/2 h-[44rem] w-[44rem] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, color-mix(in oklab, var(--primary) 22%, transparent), transparent 64%)',
        }}
      />
      <div
        className="drift-slow absolute top-[46rem] -left-44 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, color-mix(in oklab, var(--gold) 22%, transparent), transparent 66%)',
        }}
      />
      <div
        className="drift-slow absolute top-[104rem] -right-44 h-[38rem] w-[38rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, color-mix(in oklab, var(--teal) 16%, transparent), transparent 66%)',
        }}
      />
      <div className="absolute inset-0 grid-veil" />
    </div>
  )
}
