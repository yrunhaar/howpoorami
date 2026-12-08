"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { StateBlock } from "@family/ui/StateBlock";
import { stripLocale, localePath } from "@family/i18n/urls";
import { UI_COPY } from "@family/i18n/ui-copy";
import type { LocaleCode } from "@family/i18n/locales";

/** Global 404. The static shell is English; the locale is read from the URL path after hydration. */
export default function NotFoundContent() {
  const [locale, setLocale] = useState<LocaleCode>("en");
  useEffect(() => {
    const detected = stripLocale(window.location.pathname).locale;
    setLocale(detected);
    document.documentElement.lang = detected === "zh-cn" ? "zh-CN" : detected;
  }, []);
  const ui = UI_COPY[locale];
  return (
    <main className="container-page flex min-h-[70vh] flex-col items-center justify-center gap-8 py-16 text-center">
      <p className="text-hero-number text-accent-text" aria-hidden="true">404</p>
      <StateBlock
        kind="empty"
        title={ui.notFoundTitle}
        body={ui.notFoundBody}
        action={
          <Link href={localePath(locale, "/")} className="inline-flex min-h-11 items-center rounded-sm bg-accent px-5 text-sm font-medium text-accent-fg hover:bg-accent-hover">
            {ui.backHome}
          </Link>
        }
      />
    </main>
  );
}
