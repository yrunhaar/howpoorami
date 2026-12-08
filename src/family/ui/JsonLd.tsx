import { renderBlocks, type JsonLdBlock } from "../seo/jsonld";

/** Emits one <script type="application/ld+json"> per block; throws on invalid or duplicate-type blocks. */
export function JsonLd({ blocks }: { readonly blocks: readonly JsonLdBlock[] }) {
  return (
    <>
      {renderBlocks(blocks).map((json, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      ))}
    </>
  );
}
