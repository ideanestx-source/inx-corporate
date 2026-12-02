"use client";

import { useEffect, useRef } from "react";
import { openChat } from "@/lib/uiEvents";

/**
 * Article tools (docs/reference-notes.md section 3.5): a thin reading-progress bar (skipped under reduced
 * motion), "Print / save as PDF" (the print stylesheet doubles as the PDF export) and "Ask INX about this
 * article", which opens the chat with a starter question.
 */
export function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const article = document.getElementById("main");
        if (!article || !bar.current) return;
        const total = article.offsetHeight - innerHeight;
        bar.current.style.transform = `scaleX(${total > 0 ? Math.min(1, Math.max(0, scrollY / total)) : 0})`;
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={bar} className="read-progress" aria-hidden="true" />;
}

export function ArticleTools({ title }: { title: string }) {
  return (
    <div className="share article-tools">
      <span className="share-label">Tools</span>
      <button type="button" className="share-btn" onClick={() => window.print()}>
        Print / save as PDF
      </button>
      <button type="button" className="share-btn" onClick={() => openChat(`Summarise the INX article "${title}" in three points.`)}>
        Ask INX about this article
      </button>
    </div>
  );
}
