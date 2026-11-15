export default function StudentLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="h-3 w-24 animate-pulse rounded-full bg-white/10" />
      <div className="mt-4 h-9 w-56 animate-pulse rounded-full bg-white/10" />
      <div className="mt-4 h-4 max-w-xl animate-pulse rounded-full bg-white/5" />
      <div className="portal-panel mt-8 h-40 animate-pulse" />
    </div>
  );
}
