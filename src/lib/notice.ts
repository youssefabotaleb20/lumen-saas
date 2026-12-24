/** Whether the portfolio notice was already dismissed in this browser session. */
const SEEN_KEY = "lumen.noticeSeen";
const CLOSED_EVENT = "lumen:notice-closed";

export function noticeSeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export function markNoticeSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Storage can be blocked; the notice then shows again on the next load.
  }
  window.dispatchEvent(new Event(CLOSED_EVENT));
}

/** Runs `callback` once nothing covers the page: now, or when the notice closes. Returns a cleanup. */
export function afterNotice(callback: () => void): () => void {
  if (noticeSeen()) {
    callback();
    return () => {};
  }
  window.addEventListener(CLOSED_EVENT, callback, { once: true });
  return () => window.removeEventListener(CLOSED_EVENT, callback);
}
