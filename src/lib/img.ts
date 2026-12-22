// 720px-wide copies of the site photos live in src/assets/thumbs/ under the
// same file name. These helpers find the small copy for any imported photo so
// phones and grid tiles don't download the full-size file.
const thumbs = import.meta.glob<string>("/src/assets/thumbs/*.webp", {
  eager: true,
  import: "default",
});

const byName = new Map<string, string>();
for (const [path, url] of Object.entries(thumbs)) {
  byName.set(path.slice(path.lastIndexOf("/") + 1), url);
}

/** File name of an imported asset URL, without Vite's content hash. */
function baseName(url: string) {
  const file = url.slice(url.lastIndexOf("/") + 1).split("?")[0] ?? "";
  if (import.meta.env.DEV) return file;
  // Built files look like "name-AbCd1234.webp" (8-character hash).
  const dot = file.lastIndexOf(".");
  return dot > 9 && file[dot - 9] === "-" ? file.slice(0, dot - 9) + file.slice(dot) : file;
}

/** The 720px copy of a photo, or the photo itself when there is none. */
export function thumbOf(src: string) {
  return byName.get(baseName(src)) ?? src;
}

/** srcSet offering the 720px copy and the full-size original. */
export function srcSetOf(src: string, fullWidth = 1600) {
  const t = byName.get(baseName(src));
  return t ? `${t} 720w, ${src} ${fullWidth}w` : undefined;
}
