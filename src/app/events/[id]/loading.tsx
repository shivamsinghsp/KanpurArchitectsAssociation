export default function EventDetailLoading() {
  return (
    <div className="min-h-screen bg-beige pt-32 pb-20 animate-pulse" aria-hidden="true">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 space-y-8">
        <div className="h-4 w-28 bg-graphite/10 rounded" />
        <div className="aspect-[21/9] bg-charcoal/10 rounded-3xl" />
        <div className="h-12 w-2/3 max-w-xl bg-graphite/10 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-20 bg-white rounded-2xl border border-graphite/5" />
          ))}
        </div>
        <div className="h-40 bg-white rounded-2xl border border-graphite/5" />
      </div>
    </div>
  );
}
