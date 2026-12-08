import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const it: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["Possiedi meno del {above}% degli adulti in {country}. Un patrimonio basso è comune qui e dice più su come è distribuita la ricchezza che su di te."] },
    { min: 10, max: 40, lines: ["In {country} più adulti possiedono più di te che meno ({above}% ha di più). La metà inferiore degli adulti insieme detiene solo una piccola quota di tutta la ricchezza."] },
    { min: 40, max: 60, lines: ["Sei vicino al centro: circa il {above}% degli adulti in {country} ha più di te e il {below}% ha meno. Metà degli adulti sta da ciascun lato della posizione tipica."] },
    { min: 60, max: 90, lines: ["Possiedi più del {below}% degli adulti in {country}. Molte persone di questo gruppo si definiscono classe media; ecco dove si trova davvero il centro."] },
    { min: 90, max: 99, lines: ["Sei nel 10% più ricco degli adulti in {country}. Questo gruppo detiene la maggior parte della ricchezza del paese ed è ancora lontano dall'1% più ricco."] },
    { min: 99, max: 101, lines: ["Sei nell'1% più ricco degli adulti in {country}. Insieme, questo gruppo detiene una quota molto grande della ricchezza privata del paese."] },
  ],
};
