import { Fragment } from "react";

/** Words that ink in one by one when an ancestor gets `.in` (wrap in <Reveal>). */
export function InkWords({ text }: Readonly<{ text: string }>) {
  const parts = text.split(/(\s+)/);
  let n = 0;
  return (
    <>
      {parts.map((p, i) =>
        /^\s+$/.test(p) || p === "" ? (
          <Fragment key={i}>{p}</Fragment>
        ) : (
          <span key={i} className="ink-w" style={{ ["--i" as string]: n++ }}>
            {p}
          </span>
        ),
      )}
    </>
  );
}
