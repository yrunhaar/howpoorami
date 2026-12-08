/**
 * URL matching with CommonMark-style balanced parentheses: `(...)` pairs inside a URL are kept,
 * an unbalanced trailing ")" is not part of the URL.
 */
export const URL_BODY = String.raw`(?:[^\s()]|\([^\s()]*\))+`;
export const HTTP_URL_SRC = String.raw`https?:\/\/${URL_BODY}`;
export const httpUrlRe = (flags = "") => new RegExp(HTTP_URL_SRC, flags);
/** Markdown inline link `[label](href)`, href with balanced parens. */
export const MD_LINK_SRC = String.raw`\[[^\]]+\]\((?:[^()\s]|\([^()\s]*\))+\)`;
