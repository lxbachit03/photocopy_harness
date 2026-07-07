function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="h-[120px] rounded-[2px] bg-[#ECE9E3] md:h-[190px]" />
      <div className="mt-2 h-3 w-4/5 rounded bg-[#ECE9E3]" />
      <div className="mt-1.5 h-2.5 w-1/2 rounded bg-[#F1EFEA]" />
    </div>
  );
}

/** Loading skeleton matching real card proportions (mockup 2c). */
export default function ProductListingLoading() {
  return (
    <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-6 md:px-9">
      <div className="pt-2 md:pt-10">
        <div className="h-8 w-56 animate-pulse rounded bg-[#ECE9E3] md:h-10" />
      </div>
      <div className="grid grid-cols-2 gap-3.5 pt-[18px] md:grid-cols-4 md:gap-6 md:pt-7">
        {Array.from({ length: 8 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    </main>
  );
}
