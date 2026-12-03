export function revalidatePath(_path?: string) {
  // No-op in static SPA — client navigations refetch as needed.
}

export function revalidateTag(_tag?: string) {
  // No-op in static SPA.
}

export function unstable_cache<T extends (...args: never[]) => unknown>(fn: T) {
  return fn;
}
