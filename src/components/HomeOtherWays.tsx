import Link from "@family/ui/Link";
import type { LocaleCode } from "@family/i18n/locales";
import { localePath } from "@family/i18n/urls";
import { HOME_COPY } from "@/lib/i18n/content/home-copy";
import { LANDINGS } from "@/lib/landings";
import { landingCopy, type NonEnLocale } from "@/lib/landing-locale";

/** "Other ways to ask": every intent landing, in the visitor's language. Server component, so the copy tables stay out of the client bundle. */
export default function HomeOtherWays({ locale = "en" }: { readonly locale?: LocaleCode }) {
  return (
    <section className="container-page border-t border-hairline py-12 sm:py-16" aria-labelledby="other-ways">
      <h2 id="other-ways" className="font-display text-2xl font-semibold sm:text-3xl">{HOME_COPY[locale].otherWays}</h2>
      <ul className="mt-6 flex flex-wrap gap-3">
        {LANDINGS.map((l) => (
          <li key={l.slug}>
            <Link href={localePath(locale, `/${l.slug}`)} className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 py-2 text-sm font-medium text-accent-text hover:bg-surface-raised">
              {locale === "en" ? l.title : landingCopy(locale as NonEnLocale, l.slug)[0]}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
