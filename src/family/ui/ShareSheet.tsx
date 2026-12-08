"use client";

import { useRef, useState } from "react";
import { Copy, Download, Share2, X } from "../icons";
import type { UiCopy } from "../i18n/ui-copy";
import { BrandIcon, type BrandName } from "./BrandIcons";

export interface ShareSheetProps {
  readonly url: string;
  readonly title: string;
  readonly text: string;
  readonly imageUrl?: string;
  readonly copy: UiCopy;
  readonly variant?: "primary" | "ghost";
}

const TARGETS = (url: string, text: string): readonly { name: BrandName; href: string }[] => [
  { name: "X", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}` },
  { name: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}` },
  { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
  { name: "Reddit", href: `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}` },
];

const BTN = "inline-flex min-h-11 items-center gap-2 rounded-sm px-4 text-sm font-medium transition-colors duration-[var(--dur-fast)]";

/** Web Share API first; otherwise a native <dialog> sheet (focus trap, Esc, focus return are the browser's). No third-party scripts. */
export function ShareSheet({ url, title, text, imageUrl, copy, variant = "primary" }: ShareSheetProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState(text);
  const label = (n: BrandName): string => ({ X: copy.shareOnX, WhatsApp: copy.shareOnWhatsApp, LinkedIn: copy.shareOnLinkedIn, Reddit: copy.shareOnReddit })[n];

  const onShare = async () => {
    if (typeof navigator.share === "function") {
      try { await navigator.share({ title, text, url }); return; } catch (e) { if ((e as DOMException).name === "AbortError") return; }
    }
    dialog.current?.showModal();
  };
  const onCopy = async () => {
    try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: the URL field stays selectable */ }
  };

  return (
    <>
      <button type="button" onClick={onShare} className={`${BTN} ${variant === "primary" ? "bg-accent text-accent-fg hover:bg-accent-hover" : "border border-hairline-strong text-fg hover:bg-surface-sunken"}`}>
        <Share2 size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        {copy.share}
      </button>
      <dialog ref={dialog} aria-labelledby="share-title" className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-lg border border-hairline bg-surface-raised p-0 text-fg shadow-3 backdrop:bg-black/40">
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <h2 id="share-title" className="font-display text-xl font-medium">{copy.shareTitle}</h2>
          <button type="button" aria-label={copy.close} onClick={() => dialog.current?.close()} className="grid size-11 place-items-center rounded-sm hover:bg-surface-sunken">
            <X size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-5 p-5">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- OG preview, static PNG
            <img src={imageUrl} alt={copy.preview} width={1200} height={630} loading="lazy" className="aspect-[1200/630] w-full rounded-md border border-hairline" />
          ) : null}
          <label className="block text-sm text-fg-muted">
            {copy.yourText}
            <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={2} className="mt-1 w-full rounded-sm border border-hairline-strong bg-surface p-3 text-base text-fg" />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={onCopy} className={`${BTN} border border-hairline-strong hover:bg-surface-sunken`}>
              <Copy size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
              {copy.copyLink}
            </button>
            {imageUrl ? (
              <a href={imageUrl} download className={`${BTN} border border-hairline-strong hover:bg-surface-sunken`}>
                <Download size={20} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
                PNG
              </a>
            ) : null}
            <span role="status" aria-live="polite" className="self-center text-sm text-positive">{copied ? copy.linkCopied : ""}</span>
          </div>
          <div>
            <p className="text-label mb-2 text-fg-muted">{copy.shareOn}</p>
            <ul className="flex flex-wrap gap-2">
              {TARGETS(url, draft).map((t) => (
                <li key={t.name}>
                  <a href={t.href} target="_blank" rel="noopener noreferrer" aria-label={label(t.name)} className={`${BTN} hairline-pill hover:bg-surface-sunken`}><BrandIcon name={t.name} />{t.name}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
