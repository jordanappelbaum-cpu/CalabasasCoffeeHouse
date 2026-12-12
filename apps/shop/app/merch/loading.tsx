import { ProductGridSkeleton } from '@/components/LineSection';

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-20" role="status" aria-label="Loading products">
      <div className="skeleton h-4 w-40" />
      <div className="skeleton mt-5 h-16 w-2/3 max-w-xl" />
      <div className="mt-14">
        <ProductGridSkeleton />
      </div>
    </div>
  );
}
