/**
 * Extrae el id de cualquier enlace de YouTube (watch, youtu.be, shorts, live
 * o embed). Devuelve null si el enlace no es de un video.
 */
export function youtubeId(url: string): string | null {
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/))([\w-]{11})(?![\w-])/,
  );
  return match?.[1] ?? null;
}
