/** Neutral skeleton for any route still rendering on the server. */
export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8" role="status" aria-label="Loading">
      <div className="skeleton h-4 w-48" />
      <div className="skeleton mt-6 h-20 w-full max-w-xl" />
      <div className="skeleton mt-10 h-[40vh] w-full" />
    </div>
  );
}
