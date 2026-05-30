/** Strip trailing slashes so axios paths like `/quran/random-verse` join cleanly. */
export function normalizeApiUrl(raw: string | undefined): string {
  return (raw ?? '').replace(/\/+$/, '');
}

export function getApiUrl(): string {
  return normalizeApiUrl(import.meta.env.VITE_API_URL);
}

export function getExtensionSecret(): string {
  return import.meta.env.VITE_EXTENSION_SECRET ?? '';
}
