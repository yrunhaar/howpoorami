/** All intent landings: the original five plus the extended set. */
import { CORE_LANDINGS, type Landing } from "@/lib/landings-core";
import { MORE_LANDINGS } from "@/lib/landings-more";

export type { Landing };
export const LANDINGS: readonly Landing[] = [...CORE_LANDINGS, ...MORE_LANDINGS];
