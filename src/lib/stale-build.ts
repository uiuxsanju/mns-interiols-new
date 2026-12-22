/**
 * After a new deploy, a tab that was opened earlier still asks for the previous
 * build's code-split files, which no longer exist. Instead of showing visitors
 * an error screen, reload the page once so they get the new build.
 */
const STALE_BUILD_ERROR =
  /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Unable to preload CSS|ChunkLoadError|Loading (CSS )?chunk [\w-]+ failed/i;

const RELOAD_KEY = "mns:stale-build-reload";
// If the page fails again this soon after an automatic reload, show the error
// page instead of reloading in a loop.
const RETRY_WINDOW_MS = 30_000;

export function isStaleBuildError(error: unknown): boolean {
  if (!error) return false;
  const text = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  return STALE_BUILD_ERROR.test(text);
}

/** Reloads the page unless it was just reloaded for this reason. Returns true when a reload started. */
export function reloadForNewBuild(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < RETRY_WINDOW_MS) return false;
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // Storage is blocked (some private modes): without it a loop can't be ruled out.
    return false;
  }
  window.location.reload();
  return true;
}
