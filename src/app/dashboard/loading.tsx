export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-surface-alt pt-32 pb-20 animate-pulse" aria-hidden="true">
      <div className="max-w-[1200px] mx-auto px-6 space-y-8">
        <div className="h-4 w-32 bg-graphite/10 rounded" />
        <div className="h-12 w-96 max-w-full bg-graphite/10 rounded-xl" />
        <div className="h-24 w-full max-w-xl bg-graphite/10 rounded-xl" />
        <div className="card-surface p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-square bg-beige rounded-2xl" />
            <div className="md:col-span-2 space-y-4">
              <div className="h-10 bg-beige rounded-xl" />
              <div className="h-10 bg-beige rounded-xl" />
              <div className="h-10 bg-beige rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
