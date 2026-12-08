import type { ComedicLines } from "./types";

/** Data-bound context lines (one factual sentence plus one of perspective). Placeholders: {country}, {above}, {below}. */
export const de: ComedicLines = {
  percentileTiers: [
    { min: 0, max: 10, lines: ["Du besitzt weniger als {above}% der Erwachsenen in {country}. Geringes Vermögen ist hier verbreitet und sagt mehr über die Verteilung als über dich."] },
    { min: 10, max: 40, lines: ["In {country} besitzen mehr Erwachsene mehr als du als weniger ({above}% haben mehr). Die untere Hälfte der Erwachsenen hält zusammen nur einen kleinen Teil des gesamten Vermögens."] },
    { min: 40, max: 60, lines: ["Du liegst nahe der Mitte: etwa {above}% der Erwachsenen in {country} haben mehr als du, {below}% haben weniger. Die eine Hälfte liegt über, die andere unter der typischen Position."] },
    { min: 60, max: 90, lines: ["Du besitzt mehr als {below}% der Erwachsenen in {country}. Viele in dieser Gruppe nennen sich Mittelschicht; hier siehst du, wo die Mitte tatsächlich liegt."] },
    { min: 90, max: 99, lines: ["Du gehörst zu den oberen 10% der Erwachsenen in {country}. Diese Gruppe hält den Großteil des Vermögens und ist noch weit vom obersten 1% entfernt."] },
    { min: 99, max: 101, lines: ["Du gehörst zum obersten 1% der Erwachsenen in {country}. Zusammen hält diese Gruppe einen sehr großen Anteil des privaten Vermögens des Landes."] },
  ],
};
