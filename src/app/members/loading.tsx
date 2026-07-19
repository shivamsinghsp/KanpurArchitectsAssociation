export default function MembersLoading() {
  return (
    <div className="min-h-screen bg-beige animate-pulse" aria-hidden="true">
      <div className="min-h-[85vh] bg-charcoal/20" />
      <div className="relative z-20 -mt-8 bg-white rounded-t-[40px] py-16">
        <div className="container mx-auto px-6 md:px-12 space-y-12">
          <div className="h-10 w-64 bg-graphite/10 rounded-lg" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-36 bg-beige rounded-2xl border border-graphite/5" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
