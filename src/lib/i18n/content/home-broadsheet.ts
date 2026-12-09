/** Copy for the Broadsheet home (hero sentence calculator, result, charts). Placeholders: {pct} {country}. */
import type { LocaleCode } from "@family/i18n/locales";

export interface HomeBroadsheetCopy {
  /** The lens word inside the localized H1, set in accent italic ("" = none, e.g. CJK). */
  readonly lens: string;
  readonly sub: string;
  /** Sentence calculator: "{pre} [amount] {mid} [country]{post}". */
  readonly pre: string;
  readonly mid: string;
  readonly post: string;
  readonly amountLabel: string;
  readonly countryLabel: string;
  readonly tag: string;
  readonly label: string;
  readonly labelBottom: string;
  readonly labelTop1: string;
  readonly noData: string;
  /** Six tiers: <25, <50, <75, <90, <99, top 1%. Aimed at the gap, never at the reader. */
  readonly quips: readonly [string, string, string, string, string, string];
  readonly chartH2: string;
  readonly chartDek: string;
  readonly tabLadder: string;
  readonly tabShares: string;
  readonly capLadder: string;
  readonly capShares: string;
  readonly you: string;
  readonly groups: { readonly bottom50: string; readonly middle40: string; readonly top10: string; readonly top1: string };
  readonly note: string;
  readonly percentileOf: string;
  readonly more: string;
}

export const HOME_BROADSHEET: Readonly<Record<LocaleCode, HomeBroadsheetCopy>> = {
  en: {
    lens: "poor", sub: "Your income next to everyone else’s, at home.",
    pre: "I earn", mid: "a year, before tax, in", post: ".", amountLabel: "Annual pre-tax income in local currency", countryLabel: "Country",
    tag: "Where you stand", label: "richer than {pct}% of adults in {country}", labelBottom: "in the bottom 10% of adults in {country}", labelTop1: "in the top 1% of adults in {country}",
    noData: "No sourced income distribution for this country yet.",
    quips: [
      "Bottom quarter. Not a personal failing: in almost every country the top 10% take home more than the bottom half combined.",
      "Below the middle, alongside half of {country}. The gap worth staring at is the one above all of you.",
      "Squarely in the middle. From a billionaire’s altitude, the middle and the bottom look exactly the same.",
      "Top quarter. The top 1% would still need binoculars to spot you.",
      "Top 10%. Nice. A billionaire still passes your yearly pay before their morning coffee.",
      "Top 1%. Statistically, you could afford to fix this. No pressure.",
    ],
    chartH2: "The top pulls away", chartDek: "Each step up the ladder costs more than the last, and the last step costs the most.",
    tabLadder: "The income ladder", tabShares: "Who gets what", capLadder: "Income needed to out-earn each share of adults, {country}", capShares: "Share of national income by group, {country}",
    you: "You", groups: { bottom50: "Bottom 50%", middle40: "Middle 40%", top10: "Top 10%", top1: "Top 1%" },
    note: "Pre-tax income per adult, local currency at market exchange rates.", percentileOf: "Richer than", more: "How we measure this",
  },
  es: {
    lens: "pobre", sub: "Tus ingresos junto a los de todos los demás, en tu país.",
    pre: "Gano", mid: "al año, antes de impuestos, en", post: ".", amountLabel: "Ingresos anuales antes de impuestos en moneda local", countryLabel: "País",
    tag: "Dónde estás", label: "más rico que el {pct}% de los adultos en {country}", labelBottom: "en el 10% inferior de los adultos en {country}", labelTop1: "en el 1% superior de los adultos en {country}",
    noData: "Aún no hay una distribución de ingresos con fuente para este país.",
    quips: [
      "Cuarto inferior. No es un fallo personal: en casi todos los países el 10% más rico gana más que toda la mitad inferior junta.",
      "Por debajo de la mitad, junto a la mitad de {country}. La brecha que merece mirarse es la que está por encima de todos vosotros.",
      "Justo en el medio. Desde la altura de un milmillonario, el medio y el fondo se ven exactamente igual.",
      "Cuarto superior. El 1% más rico aún necesitaría prismáticos para verte.",
      "10% superior. Bien. Un milmillonario supera tu sueldo anual antes del café de la mañana.",
      "1% superior. Estadísticamente, podrías permitirte arreglar esto. Sin presión.",
    ],
    chartH2: "La cima se aleja", chartDek: "Cada peldaño cuesta más que el anterior, y el último es el más caro.",
    tabLadder: "La escalera de ingresos", tabShares: "Quién se lleva qué", capLadder: "Ingresos necesarios para superar a cada parte de los adultos, {country}", capShares: "Parte de la renta nacional por grupo, {country}",
    you: "Tú", groups: { bottom50: "50% inferior", middle40: "40% medio", top10: "10% superior", top1: "1% superior" },
    note: "Ingresos antes de impuestos por adulto, en moneda local a tipo de cambio de mercado.", percentileOf: "Más rico que", more: "Cómo lo medimos",
  },
  de: {
    lens: "arm", sub: "Dein Einkommen neben dem aller anderen in deinem Land.",
    pre: "Ich verdiene", mid: "im Jahr vor Steuern in", post: ".", amountLabel: "Jahreseinkommen vor Steuern in Landeswährung", countryLabel: "Land",
    tag: "Wo du stehst", label: "reicher als {pct} % der Erwachsenen in {country}", labelBottom: "unter den unteren 10 % der Erwachsenen in {country}", labelTop1: "unter den oberen 1 % der Erwachsenen in {country}",
    noData: "Für dieses Land gibt es noch keine belegte Einkommensverteilung.",
    quips: [
      "Unteres Viertel. Kein persönliches Versagen: In fast jedem Land verdienen die oberen 10 % mehr als die gesamte untere Hälfte.",
      "Unter der Mitte, zusammen mit der Hälfte von {country}. Die Lücke, die zählt, ist die über euch allen.",
      "Genau in der Mitte. Aus der Höhe eines Milliardärs sehen Mitte und unten genau gleich aus.",
      "Oberes Viertel. Das oberste 1 % bräuchte trotzdem ein Fernglas, um dich zu sehen.",
      "Obere 10 %. Schön. Ein Milliardär überholt dein Jahresgehalt noch vor dem Morgenkaffee.",
      "Oberes 1 %. Statistisch könntest du dir leisten, das zu ändern. Kein Druck.",
    ],
    chartH2: "Die Spitze zieht davon", chartDek: "Jede Stufe der Leiter kostet mehr als die vorige, und die letzte am meisten.",
    tabLadder: "Die Einkommensleiter", tabShares: "Wer bekommt was", capLadder: "Einkommen, um jeden Anteil der Erwachsenen zu überholen, {country}", capShares: "Anteil am Nationaleinkommen nach Gruppe, {country}",
    you: "Du", groups: { bottom50: "Untere 50 %", middle40: "Mittlere 40 %", top10: "Obere 10 %", top1: "Oberes 1 %" },
    note: "Einkommen vor Steuern pro Erwachsenem, in Landeswährung zu Marktkursen.", percentileOf: "Reicher als", more: "Wie wir das messen",
  },
  fr: {
    lens: "pauvre", sub: "Vos revenus à côté de ceux de tous les autres, chez vous.",
    pre: "Je gagne", mid: "par an, avant impôt, en", post: ".", amountLabel: "Revenu annuel avant impôt en monnaie locale", countryLabel: "Pays",
    tag: "Votre place", label: "plus riche que {pct} % des adultes en {country}", labelBottom: "dans les 10 % inférieurs des adultes en {country}", labelTop1: "dans le 1 % supérieur des adultes en {country}",
    noData: "Pas encore de distribution des revenus sourcée pour ce pays.",
    quips: [
      "Quart inférieur. Pas un échec personnel : dans presque tous les pays, les 10 % du haut gagnent plus que toute la moitié du bas.",
      "Sous le milieu, avec la moitié de {country}. L’écart qui mérite qu’on le regarde est celui au-dessus de vous tous.",
      "Pile au milieu. Vu d’en haut par un milliardaire, le milieu et le bas se ressemblent exactement.",
      "Quart supérieur. Le 1 % du haut aurait encore besoin de jumelles pour vous apercevoir.",
      "10 % supérieurs. Bien. Un milliardaire dépasse votre salaire annuel avant son café du matin.",
      "1 % supérieur. Statistiquement, vous pourriez vous offrir de régler ça. Sans pression.",
    ],
    chartH2: "Le sommet s’éloigne", chartDek: "Chaque marche coûte plus que la précédente, et la dernière coûte le plus.",
    tabLadder: "L’échelle des revenus", tabShares: "Qui reçoit quoi", capLadder: "Revenu nécessaire pour dépasser chaque part des adultes, {country}", capShares: "Part du revenu national par groupe, {country}",
    you: "Vous", groups: { bottom50: "50 % inférieurs", middle40: "40 % du milieu", top10: "10 % supérieurs", top1: "1 % supérieur" },
    note: "Revenu avant impôt par adulte, en monnaie locale au taux de change du marché.", percentileOf: "Plus riche que", more: "Comment nous le mesurons",
  },
  pt: {
    lens: "pobre", sub: "O seu rendimento ao lado do de todos os outros, no seu país.",
    pre: "Ganho", mid: "por ano, antes de impostos, em", post: ".", amountLabel: "Rendimento anual antes de impostos em moeda local", countryLabel: "País",
    tag: "Onde está", label: "mais rico do que {pct}% dos adultos em {country}", labelBottom: "nos 10% inferiores dos adultos em {country}", labelTop1: "no 1% do topo dos adultos em {country}",
    noData: "Ainda não há distribuição de rendimento com fonte para este país.",
    quips: [
      "Quarto inferior. Não é uma falha pessoal: em quase todos os países os 10% do topo ganham mais do que toda a metade inferior junta.",
      "Abaixo do meio, ao lado de metade de {country}. A distância que vale a pena olhar é a que está acima de todos vós.",
      "Mesmo no meio. Visto da altura de um bilionário, o meio e o fundo parecem exatamente iguais.",
      "Quarto superior. O 1% do topo ainda precisaria de binóculos para o ver.",
      "10% do topo. Boa. Um bilionário ultrapassa o seu salário anual antes do café da manhã.",
      "1% do topo. Estatisticamente, podia dar-se ao luxo de resolver isto. Sem pressão.",
    ],
    chartH2: "O topo afasta-se", chartDek: "Cada degrau custa mais do que o anterior, e o último custa mais do que todos.",
    tabLadder: "A escada de rendimentos", tabShares: "Quem fica com o quê", capLadder: "Rendimento necessário para ultrapassar cada parte dos adultos, {country}", capShares: "Parte do rendimento nacional por grupo, {country}",
    you: "Você", groups: { bottom50: "50% inferiores", middle40: "40% do meio", top10: "10% do topo", top1: "1% do topo" },
    note: "Rendimento antes de impostos por adulto, em moeda local à taxa de câmbio de mercado.", percentileOf: "Mais rico do que", more: "Como medimos isto",
  },
  it: {
    lens: "povero", sub: "Il tuo reddito accanto a quello di tutti gli altri, nel tuo Paese.",
    pre: "Guadagno", mid: "all’anno, al lordo, in", post: ".", amountLabel: "Reddito annuo lordo in valuta locale", countryLabel: "Paese",
    tag: "Dove ti trovi", label: "più ricco del {pct}% degli adulti in {country}", labelBottom: "nel 10% inferiore degli adulti in {country}", labelTop1: "nell’1% superiore degli adulti in {country}",
    noData: "Non c’è ancora una distribuzione del reddito con fonte per questo Paese.",
    quips: [
      "Quarto inferiore. Non è una colpa personale: in quasi tutti i Paesi il 10% più ricco guadagna più dell’intera metà inferiore.",
      "Sotto la metà, insieme a metà di {country}. Il divario da guardare è quello sopra tutti voi.",
      "Proprio nel mezzo. Dall’altezza di un miliardario, il mezzo e il fondo sembrano identici.",
      "Quarto superiore. L’1% più ricco avrebbe ancora bisogno del binocolo per vederti.",
      "10% superiore. Bene. Un miliardario supera il tuo stipendio annuo prima del caffè del mattino.",
      "1% superiore. Statisticamente, potresti permetterti di sistemare le cose. Nessuna pressione.",
    ],
    chartH2: "La cima si allontana", chartDek: "Ogni gradino costa più del precedente, e l’ultimo costa più di tutti.",
    tabLadder: "La scala dei redditi", tabShares: "Chi prende cosa", capLadder: "Reddito necessario per superare ogni quota di adulti, {country}", capShares: "Quota del reddito nazionale per gruppo, {country}",
    you: "Tu", groups: { bottom50: "50% inferiore", middle40: "40% centrale", top10: "10% superiore", top1: "1% superiore" },
    note: "Reddito lordo per adulto, in valuta locale ai tassi di cambio di mercato.", percentileOf: "Più ricco del", more: "Come lo misuriamo",
  },
  ja: {
    lens: "", sub: "あなたの収入を、同じ国のほかの人と並べて。",
    pre: "私は", mid: "を毎年（税引前）稼いでいる。国は", post: "。", amountLabel: "税引前の年収（現地通貨）", countryLabel: "国",
    tag: "あなたの位置", label: "{country}の成人の{pct}%より豊か", labelBottom: "{country}の成人の下位10%", labelTop1: "{country}の成人の上位1%",
    noData: "この国には出典付きの所得分布がまだありません。",
    quips: [
      "下位4分の1。あなたのせいではありません。ほぼすべての国で、上位10%は下位半分の合計より多く稼いでいます。",
      "真ん中より下、{country}の半分と一緒です。見るべき差は、あなたたち全員の上にあります。",
      "ちょうど真ん中。億万長者の高さから見れば、真ん中も下も同じに見えます。",
      "上位4分の1。上位1%から見つけてもらうには、まだ双眼鏡が必要です。",
      "上位10%。いいですね。それでも億万長者は朝のコーヒー前にあなたの年収を超えます。",
      "上位1%。統計的には、これを直す余裕があります。プレッシャーはかけません。",
    ],
    chartH2: "上だけが離れていく", chartDek: "はしごの一段ごとに必要な額は増え、最後の一段が最も高くつきます。",
    tabLadder: "所得のはしご", tabShares: "誰が何を得るか", capLadder: "成人の各割合を上回るのに必要な所得、{country}", capShares: "グループ別の国民所得シェア、{country}",
    you: "あなた", groups: { bottom50: "下位50%", middle40: "中間40%", top10: "上位10%", top1: "上位1%" },
    note: "成人1人あたりの税引前所得、市場為替レートの現地通貨。", percentileOf: "より豊か", more: "測り方について",
  },
  "zh-cn": {
    lens: "", sub: "把你的收入放在同一个国家的所有人旁边。",
    pre: "我每年税前收入", mid: "，所在国家是", post: "。", amountLabel: "税前年收入（当地货币）", countryLabel: "国家",
    tag: "你的位置", label: "比{country}{pct}%的成年人更富有", labelBottom: "处于{country}成年人的后10%", labelTop1: "处于{country}成年人的前1%",
    noData: "该国暂无有来源的收入分布数据。",
    quips: [
      "后四分之一。这不是你个人的失败：几乎在每个国家，前10%的收入都超过后一半人的总和。",
      "低于中间，与{country}的一半人在一起。真正值得关注的差距，在你们所有人之上。",
      "正好在中间。从亿万富翁的高度看，中间和底层完全一样。",
      "前四分之一。前1%的人仍需要望远镜才能看到你。",
      "前10%。不错。亿万富翁在喝早咖啡之前就超过了你的年薪。",
      "前1%。从统计上看，你负担得起去改变这一切。没有压力。",
    ],
    chartH2: "顶层越走越远", chartDek: "阶梯每上一级都比上一级更贵，最后一级最贵。",
    tabLadder: "收入阶梯", tabShares: "谁得到什么", capLadder: "超过各比例成年人所需的收入，{country}", capShares: "各群体占国民收入的份额，{country}",
    you: "你", groups: { bottom50: "后50%", middle40: "中间40%", top10: "前10%", top1: "前1%" },
    note: "每名成年人的税前收入，按市场汇率计的当地货币。", percentileOf: "更富有", more: "我们如何衡量",
  },
};
