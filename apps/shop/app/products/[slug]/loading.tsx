export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8" role="status" aria-label="Loading product">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div className="skeleton aspect-[4/5]" />
        <div className="lg:pt-10">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton mt-5 h-14 w-4/5" />
          <div className="skeleton mt-5 h-7 w-24" />
          <div className="skeleton mt-10 h-24 w-full" />
          <div className="skeleton mt-10 h-12 w-full" />
        </div>
      </div>
    </div>
  );
}
