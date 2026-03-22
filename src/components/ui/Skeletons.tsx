// Skeleton placeholder components for loading states

export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-square skeleton rounded-none" />
      <div className="mt-3 space-y-2">
        <div className="h-3 skeleton w-16 rounded" />
        <div className="h-4 skeleton w-3/4 rounded" />
        <div className="h-3 skeleton w-24 rounded" />
        <div className="h-5 skeleton w-20 rounded" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 animate-pulse">
      <div className="aspect-square skeleton" />
      <div className="space-y-6 pt-8">
        <div className="h-4 skeleton w-24 rounded" />
        <div className="h-10 skeleton w-3/4 rounded" />
        <div className="h-6 skeleton w-32 rounded" />
        <div className="space-y-2">
          <div className="h-4 skeleton rounded" />
          <div className="h-4 skeleton rounded" />
          <div className="h-4 skeleton w-2/3 rounded" />
        </div>
        <div className="h-14 skeleton rounded-none" />
      </div>
    </div>
  );
}
