export default function DashboardLoading() {
  return (
    <div className="animate-pulse">
      {/* Title skeleton */}
      <div className="mb-12">
        <div className="w-80 h-10 rounded-2xl bg-muted mb-4" />
        <div className="w-64 h-5 rounded-full bg-muted" />
      </div>

      {/* Stats grid skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-card rounded-[2rem] p-8 border border-border/30">
            <div className="flex justify-between mb-4">
              <div className="w-24 h-4 rounded-full bg-muted" />
              <div className="w-10 h-10 rounded-full bg-muted" />
            </div>
            <div className="w-16 h-12 rounded-xl bg-muted mb-2" />
            <div className="w-40 h-3 rounded-full bg-muted" />
          </div>
        ))}
      </div>

      {/* Cards skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-card rounded-[2rem] border border-border/30">
          <div className="p-8 pb-6 border-b border-border/30 flex justify-between">
            <div>
              <div className="w-40 h-6 rounded-full bg-muted mb-2" />
              <div className="w-52 h-4 rounded-full bg-muted" />
            </div>
            <div className="w-20 h-8 rounded-full bg-muted" />
          </div>
          <div className="p-8 space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-background border border-border/30">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-full bg-muted" />
                  <div>
                    <div className="w-24 h-5 rounded-full bg-muted mb-2" />
                    <div className="w-36 h-3 rounded-full bg-muted" />
                  </div>
                </div>
                <div className="w-28 h-8 rounded-full bg-muted" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-card rounded-[2rem] border border-border/30">
            <div className="p-8 pb-6 border-b border-border/30 flex justify-between">
              <div>
                <div className="w-36 h-6 rounded-full bg-muted mb-2" />
                <div className="w-48 h-4 rounded-full bg-muted" />
              </div>
              <div className="w-20 h-8 rounded-full bg-muted" />
            </div>
            <div className="p-8 space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="p-6 rounded-2xl bg-background border border-border/30">
                  <div className="w-full h-5 rounded-full bg-muted mb-3" />
                  <div className="w-20 h-3 rounded-full bg-muted" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-[2rem] border border-border/30 p-8">
            <div className="w-44 h-6 rounded-full bg-muted mb-6" />
            <div className="flex justify-between mb-3">
              <div className="w-20 h-4 rounded-full bg-muted" />
              <div className="w-10 h-6 rounded-full bg-muted" />
            </div>
            <div className="w-full h-3 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
