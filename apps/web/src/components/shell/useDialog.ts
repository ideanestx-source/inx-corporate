"use client";

import { type RefObject, useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let locks = 0;
/** Open dialogs, oldest first. Only the topmost one handles Escape and Tab, so stacked dialogs (a menu opened over the cookie banner) never close or trap each other. */
const stack: symbol[] = [];

/**
 * Modal behaviour for the shell's dialogs (menu, search, chat, cookie banner): moves focus in, traps Tab,
 * closes on Escape, locks page scroll and returns focus to the element that opened it.
 * The reference site lacked all of these (docs/reference-notes.md section 2).
 */
export function useDialog(
  open: boolean,
  ref: RefObject<HTMLElement | null>,
  onClose: () => void,
  { lockScroll = true, initial }: { lockScroll?: boolean; initial?: RefObject<HTMLElement | null> } = {},
) {
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const opener = document.activeElement as HTMLElement | null;
    const items = () =>
      Array.from(el.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.getClientRects().length > 0 && !n.closest("[inert]"),
      );
    const start = initial?.current ?? items()[0] ?? el;
    requestAnimationFrame(() => start.focus({ preventScroll: true }));
    const id = Symbol("dialog");
    stack.push(id);

    const onKey = (e: KeyboardEvent) => {
      if (stack[stack.length - 1] !== id) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close.current();
        return;
      }
      if (e.key !== "Tab") return;
      const list = items();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (!active || !el.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    if (lockScroll && locks++ === 0) document.documentElement.classList.add("is-locked");

    return () => {
      document.removeEventListener("keydown", onKey);
      stack.splice(stack.indexOf(id), 1);
      if (lockScroll && --locks === 0) document.documentElement.classList.remove("is-locked");
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [open, ref, lockScroll, initial]);
}
