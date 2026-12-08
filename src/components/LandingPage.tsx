import { IntentLanding } from "@family/ui/IntentLanding";
import { PullQuote } from "@family/ui/PullQuote";
import { SITE_URL } from "@/site.config";
import { LANDINGS } from "@/lib/landings";
import { QUOTES } from "@/lib/quotes";
import LandingCalculator from "@/components/LandingCalculator";

export function landingBySlug(slug: string) {
  const l = LANDINGS.find((x) => x.slug === slug);
  if (!l) throw new Error(`unknown landing ${slug}`);
  return l;
}

export default function LandingPage({ slug }: { readonly slug: string }) {
  const l = landingBySlug(slug);
  return (
    <IntentLanding
      locale="en" siteUrl={SITE_URL} path={`/${l.slug}`} brand="How Poor Am I?" homeLabel="Home" title={l.title} description={l.description} category={l.category}
      answer={l.answer} calculator={<LandingCalculator mode={l.mode} preset={l.preset} />} sections={l.sections} faqHeading="Frequently asked questions" faq={l.faq}
      relatedHeading="Keep exploring" related={l.related}
      footer={<PullQuote {...QUOTES.wir2022} sourceLabel="Source" />}
    />
  );
}
