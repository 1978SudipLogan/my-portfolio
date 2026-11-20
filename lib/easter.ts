/** Tiny window-event bus for the site's easter eggs, so unrelated components stay decoupled. */
export const MATRIX_EVENT = "portfolio:matrix";
export const TOAST_EVENT = "portfolio:toast";

export type ToastDetail = { title: string; text: string };

export function triggerMatrix() {
  window.dispatchEvent(new CustomEvent(MATRIX_EVENT));
}

export function showToast(detail: ToastDetail) {
  window.dispatchEvent(new CustomEvent<ToastDetail>(TOAST_EVENT, { detail }));
}
