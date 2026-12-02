"use client";

import { useEffect, useRef } from "react";

/**
 * A tiny window-event bus so server-rendered buttons anywhere (footer, articles, 404) can open the shell's
 * client dialogs without sharing React context: search, the Ask INX chat and the cookie preference centre.
 */
type Events = {
  "inx:search": { q?: string };
  "inx:chat": { prompt?: string };
  "inx:consent": Record<string, never>;
};

export function emit<K extends keyof Events>(name: K, detail: Events[K]) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

export function useUiEvent<K extends keyof Events>(name: K, handler: (detail: Events[K]) => void) {
  const ref = useRef(handler);
  useEffect(() => {
    ref.current = handler;
  });
  useEffect(() => {
    const fn = (e: Event) => ref.current((e as CustomEvent<Events[K]>).detail);
    window.addEventListener(name, fn);
    return () => window.removeEventListener(name, fn);
  }, [name]);
}

export const openSearch = (q?: string) => emit("inx:search", { q });
export const openChat = (prompt?: string) => emit("inx:chat", { prompt });
export const openConsent = () => emit("inx:consent", {});
