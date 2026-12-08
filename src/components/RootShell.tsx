import "@/app/globals.css";
import FxRefresh from "@/components/FxRefresh";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SupportRail from "@/components/SupportRail";
import { ThemeProvider } from "@family/ui/ThemeProvider";
import { ThemeScript } from "@family/theme/ThemeScript";
import { fontVariables } from "@family/fonts";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getDictionary } from "@/lib/i18n";
import { LOCALES, type LocaleCode } from "@family/i18n/locales";

/**
 * The `<html>` shell. Both root layouts (`(en)` and `[slug]`) render it with
 * the page's locale, so the static HTML carries the right `lang` and `dir`.
 */
export default function RootShell({
  locale,
  children,
}: Readonly<{ locale: LocaleCode; children: React.ReactNode }>) {
  const { meta } = getDictionary(locale);
  const info = LOCALES[locale];
  return (
    <html
      lang={info.bcp47}
      dir={info.direction}
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: meta.siteName,
              description: meta.homeDescription,
              inLanguage: info.bcp47,
              applicationCategory: "FinanceApplication",
              operatingSystem: "Any",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <LanguageProvider>
            <Navigation />
            <FxRefresh />
            {children}
            <SupportRail />
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
