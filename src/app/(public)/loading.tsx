export default function PublicLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header skeleton */}
      <div className="h-16 mx-4 md:mx-auto max-w-6xl mt-4">
        <div className="flex items-center justify-between h-full px-6 bg-card/50 rounded-3xl border border-border/30 animate-pulse">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-muted" />
            <div className="w-24 h-4 rounded-full bg-muted" />
          </div>
          <div className="hidden md:flex gap-2">
            <div className="w-16 h-4 rounded-full bg-muted" />
            <div className="w-16 h-4 rounded-full bg-muted" />
            <div className="w-16 h-4 rounded-full bg-muted" />
          </div>
          <div className="hidden md:flex gap-2">
            <div className="w-16 h-8 rounded-full bg-muted" />
            <div className="w-24 h-8 rounded-full bg-muted" />
          </div>
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="flex flex-col items-center justify-center pt-32 pb-24 px-4">
        <div className="w-48 h-8 rounded-full bg-muted animate-pulse mb-8" />
        <div className="w-full max-w-2xl h-16 rounded-2xl bg-muted animate-pulse mb-4" />
        <div className="w-full max-w-xl h-16 rounded-2xl bg-muted animate-pulse mb-8" />
        <div className="w-full max-w-lg h-6 rounded-full bg-muted animate-pulse mb-4" />
        <div className="w-full max-w-md h-6 rounded-full bg-muted animate-pulse mb-12" />
        <div className="flex gap-4">
          <div className="w-40 h-14 rounded-full bg-muted animate-pulse" />
          <div className="w-48 h-14 rounded-full bg-muted animate-pulse" />
        </div>
      </div>

      {/* Cards skeleton */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-card rounded-[2rem] p-8 border border-border/30 animate-pulse">
              <div className="w-12 h-12 rounded-2xl bg-muted mb-6" />
              <div className="w-3/4 h-6 rounded-full bg-muted mb-4" />
              <div className="w-full h-4 rounded-full bg-muted mb-2" />
              <div className="w-2/3 h-4 rounded-full bg-muted" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
