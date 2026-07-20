export default function LoadingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8ff]">
      {/* 1. Hero Section Skeleton */}
      <section className="relative w-full h-[600px] bg-[#e3e2ea] overflow-hidden">
        <div className="absolute inset-0 skeleton-shimmer-hero" />
        <div className="relative bg-white z-10 max-w-container-max mx-auto px-4 sm:px-[2.5rem] h-full flex flex-col justify-start  gap-6">
          <div className="h-24 sm:h-20 "></div>

          <div className="h-4 w-1/2 bg-[#e3e2ea] rounded animate-pulse" />

          {/* Headline */}
          <div className="h-12 w-[85%] sm:w-[60%] bg-[#e3e2ea] rounded sm:rounded-xl animate-pulse" />
          {/* Subtext */}
          <div className="space-y-3">
            <div className="h-4 w-1/2 bg-[#e3e2ea] rounded animate-pulse" />
            <div className="h-4 w-1/3 bg-[#e3e2ea] rounded animate-pulse" />
          </div>
          {/* CTA Button */}
          <div className="h-10 w-35 bg-[#e3e2ea] rounded-sm animate-pulse mt-4" />
        </div>
      </section>

      {/* 2. Ministerial Section Skeleton */}
      <section className="max-w-container-max mx-auto px-4  sm:px-[2.5rem] py-[4rem] w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.5rem]">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="bg-[#ffffff] p-[1rem] rounded-xl border border-[#c4c6d4] flex items-center gap-6"
            >
              <div className="w-32 h-32 bg-[#e3e2ea] rounded-lg animate-pulse shrink-0" />
              <div className="flex-1 space-y-3">
                <div className="h-6 w-3/4 bg-[#e3e2ea] rounded animate-pulse" />
                <div className="h-4 w-1/2 bg-[#e3e2ea] rounded animate-pulse" />
                <div className="h-4 w-2/3 bg-[#e3e2ea] rounded animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Initiatives Section Skeleton */}
      <section className="bg-surface-muted py-[4rem] w-full">
        <div className="max-w-container-max mx-auto px-[2.5rem]">
          <div className="h-8 w-64 bg-[#e3e2ea] rounded animate-pulse mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[1.5rem] h-[450px]">
            {/* Large Card */}
            <div className="lg:col-span-2 bg-[#ffffff] rounded-xl border border-[#c4c6d4] overflow-hidden p-[2rem] flex flex-col justify-end gap-4 relative">
              <div className="absolute inset-0 skeleton-shimmer opacity-20" />
              <div className="relative z-10 h-8 w-1/3 bg-[#e3e2ea] rounded animate-pulse" />
              <div className="relative z-10 h-12 w-2/3 bg-[#e3e2ea] rounded animate-pulse" />
            </div>
            {/* Stacked smaller cards */}
            <div className="flex flex-col gap-[1.5rem]">
              {[0, 1].map((i) => (
                <div
                  key={i}
                  className="flex-1 bg-[#ffffff] rounded-xl border border-[#c4c6d4] p-[1rem] flex flex-col justify-center gap-3 relative overflow-hidden"
                >
                  <div className="absolute inset-0 skeleton-shimmer opacity-10" />
                  <div className="h-6 w-1/2 bg-[#e3e2ea] rounded animate-pulse relative z-10" />
                  <div className="h-4 w-3/4 bg-[#e3e2ea] rounded animate-pulse relative z-10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Combined Grid Section Skeleton */}
      <section className="max-w-container-max mx-auto px-[2.5rem] py-[4rem] grid grid-cols-1 lg:grid-cols-3 gap-[1.5rem] w-full">
        {/* Key Offerings (2x2 Grid) */}
        <div className="lg:col-span-2">
          <div className="h-8 w-48 bg-[#e3e2ea] rounded animate-pulse mb-6" />
          <div className="grid grid-cols-2 gap-6">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-40 bg-[#ffffff] border border-[#c4c6d4] rounded-xl p-6 flex flex-col gap-4"
              >
                <div className="w-12 h-12 bg-[#e3e2ea] rounded-full animate-pulse" />
                <div className="h-6 w-2/3 bg-[#e3e2ea] rounded animate-pulse" />
              </div>
            ))}
          </div>
        </div>

        {/* What's New (Vertical List) */}
        <div className="bg-[#ffffff] border border-[#c4c6d4] rounded-xl p-[1rem] flex flex-col">
          <div className="h-8 w-40 bg-[#e3e2ea] rounded animate-pulse mb-6" />
          <div className="space-y-6">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex gap-4">
                <div className="w-16 h-16 bg-[#e3e2ea] rounded-lg shrink-0 animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-full bg-[#e3e2ea] rounded animate-pulse" />
                  <div className="h-4 w-3/4 bg-[#e3e2ea] rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
