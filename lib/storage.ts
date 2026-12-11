const memory = new Map<string, unknown>();
export function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem("cm." + key + ".v1");
    if (raw !== null) return JSON.parse(raw) ?? fallback;
  } catch {}
  return (memory.get(key) as T) ?? fallback;
}
export function save(key: string, value: unknown) {
  memory.set(key, value);
  try {
    localStorage.setItem("cm." + key + ".v1", JSON.stringify(value));
  } catch {}
}
