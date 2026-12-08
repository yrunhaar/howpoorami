import type { LocaleCode } from "@family/i18n/locales";

export interface LandingCommon {
  readonly faqHeading: string; readonly relatedHeading: string; readonly home: string; readonly calc: string; readonly tableHeading: string;
  readonly tableIntro: string; readonly head: readonly [country: string, top1: string, top10: string, middle40: string, bottom50: string];
  readonly dataSentence: string; readonly dataSentenceIncome: string;
  readonly faq: readonly [q1: string, a1: string, q2: string, a2: string, q3: string, a3: string];
  readonly methodHeading: string; readonly methodText: string;
}

/** Shared strings for the localized landings. Placeholders: {country} {top1} {top10} {bottom50} {year}. */
export const COMMON: Readonly<Record<Exclude<LocaleCode, "en">, LandingCommon>> = {
  es: { faqHeading: "Preguntas frecuentes", relatedHeading: "Sigue explorando", home: "Inicio", calc: "La calculadora completa", tableHeading: "Cómo se reparte en grandes países",
    tableIntro: "Parte del total que tiene cada grupo de adultos (datos de WID).", head: ["País", "1% superior", "10% superior", "40% central", "50% inferior"],
    dataSentence: "En {country}, el 10% superior de adultos posee el {top10} de la riqueza privada, el 1% superior el {top1} y la mitad inferior el {bottom50} (WID, {year}).",
    dataSentenceIncome: "En {country}, el 10% superior de adultos recibe el {top10} de la renta antes de impuestos y la mitad inferior el {bottom50} (WID).",
    faq: ["¿Se envían mis datos a algún sitio?", "No. El cálculo se hace en tu navegador y nada de lo que escribes se guarda ni se transmite.", "¿Qué precisión tiene?", "Es una estimación a partir de datos de la Base de Datos de Desigualdad Mundial para el año indicado. No es asesoramiento financiero.", "¿Es por adulto o por hogar?", "WID mide por adulto, repartiendo por igual el patrimonio del hogar entre sus miembros adultos."],
    methodHeading: "Fuentes y límites", methodText: "Las cifras proceden de WID.world y se muestran con su año. Las encuestas pasan por alto a los hogares más ricos, por lo que WID las combina con registros fiscales y cuentas nacionales; siguen siendo estimaciones." },
  de: { faqHeading: "Häufige Fragen", relatedHeading: "Weiter entdecken", home: "Startseite", calc: "Der vollständige Rechner", tableHeading: "So ist es in großen Ländern verteilt",
    tableIntro: "Anteil am Gesamtbestand, den jede Gruppe der Erwachsenen hält (WID-Daten).", head: ["Land", "Obere 1 %", "Obere 10 %", "Mittlere 40 %", "Untere 50 %"],
    dataSentence: "In {country} halten die oberen 10 % der Erwachsenen {top10} des privaten Vermögens, die oberen 1 % {top1} und die untere Hälfte {bottom50} (WID, {year}).",
    dataSentenceIncome: "In {country} erhalten die oberen 10 % der Erwachsenen {top10} des Einkommens vor Steuern, die untere Hälfte {bottom50} (WID).",
    faq: ["Werden meine Eingaben irgendwohin gesendet?", "Nein. Die Berechnung läuft im Browser, nichts davon wird gespeichert oder übertragen.", "Wie genau ist das?", "Es ist eine Schätzung auf Basis der World Inequality Database für das angegebene Jahr. Es ist keine Finanzberatung.", "Je Erwachsenem oder je Haushalt?", "WID misst je Erwachsenem und teilt das Haushaltsvermögen gleichmäßig auf die erwachsenen Mitglieder auf."],
    methodHeading: "Quellen und Grenzen", methodText: "Die Zahlen stammen von WID.world und werden mit ihrem Jahr gezeigt. Erhebungen übersehen die reichsten Haushalte, deshalb kombiniert WID sie mit Steuerdaten und Volkswirtschaftlicher Gesamtrechnung; es bleiben Schätzungen." },
  fr: { faqHeading: "Questions fréquentes", relatedHeading: "Pour aller plus loin", home: "Accueil", calc: "Le calculateur complet", tableHeading: "La répartition dans les grands pays",
    tableIntro: "Part du total détenue par chaque groupe d'adultes (données WID).", head: ["Pays", "1 % supérieur", "10 % supérieurs", "40 % du milieu", "50 % inférieurs"],
    dataSentence: "En {country}, les 10 % supérieurs des adultes détiennent {top10} du patrimoine privé, le 1 % supérieur {top1} et la moitié inférieure {bottom50} (WID, {year}).",
    dataSentenceIncome: "En {country}, les 10 % supérieurs des adultes reçoivent {top10} du revenu avant impôt et la moitié inférieure {bottom50} (WID).",
    faq: ["Mes données sont-elles envoyées quelque part ?", "Non. Le calcul se fait dans votre navigateur et rien de ce que vous saisissez n'est enregistré ni transmis.", "Quelle est la précision ?", "C'est une estimation fondée sur la World Inequality Database pour l'année indiquée. Ce n'est pas un conseil financier.", "Par adulte ou par ménage ?", "WID mesure par adulte et répartit le patrimoine du ménage également entre ses membres adultes."],
    methodHeading: "Sources et limites", methodText: "Les chiffres viennent de WID.world et sont affichés avec leur année. Les enquêtes manquent les ménages les plus riches ; WID les combine donc aux données fiscales et aux comptes nationaux, mais cela reste des estimations." },
  "zh-cn": { faqHeading: "常见问题", relatedHeading: "继续探索", home: "首页", calc: "完整计算器", tableHeading: "主要国家的分布情况",
    tableIntro: "各成年人群体所占总量的份额（WID 数据）。", head: ["国家", "前1%", "前10%", "中间40%", "后50%"],
    dataSentence: "在{country}，成年人中的前10%持有{top10}的私人财富，前1%持有{top1}，后50%仅持有{bottom50}（WID，{year}）。",
    dataSentenceIncome: "在{country}，成年人中的前10%获得{top10}的税前收入，后50%获得{bottom50}（WID）。",
    faq: ["我输入的数据会被发送出去吗？", "不会。计算在你的浏览器中完成，你输入的内容不会被保存或传输。", "准确度如何？", "这是基于世界不平等数据库指定年份数据的估算，不构成财务建议。", "按成年人还是按家庭？", "WID 按成年人计算，把家庭财富在成年成员之间平均分配。"],
    methodHeading: "来源与局限", methodText: "数字来自 WID.world，并标注年份。住户调查往往遗漏最富有的家庭，因此 WID 将其与税务记录和国民账户结合，但结果仍是估算。" },
  ja: { faqHeading: "よくある質問", relatedHeading: "さらに見る", home: "ホーム", calc: "完全版の計算ツール", tableHeading: "主要国での分布",
    tableIntro: "各層の成人が全体に占めるシェア（WIDデータ）。", head: ["国", "上位1%", "上位10%", "中間40%", "下位50%"],
    dataSentence: "{country}では、成人の上位10%が民間資産の{top10}、上位1%が{top1}、下位半分が{bottom50}を保有しています（WID、{year}年）。",
    dataSentenceIncome: "{country}では、成人の上位10%が税引前所得の{top10}、下位半分が{bottom50}を得ています（WID）。",
    faq: ["入力した内容はどこかに送信されますか？", "いいえ。計算はブラウザ内で行われ、入力内容は保存も送信もされません。", "どれくらい正確ですか？", "表示した年のWorld Inequality Databaseに基づく推定値です。金融アドバイスではありません。", "成人1人あたりですか、世帯ですか？", "WIDは成人1人あたりで測定し、世帯の資産を成人の家族で等分します。"],
    methodHeading: "出典と限界", methodText: "数値はWID.worldによるもので、年を併記しています。調査は最富裕層の世帯を捉えにくいため、WIDは税務記録や国民経済計算と組み合わせていますが、それでも推定値です。" },
  pt: { faqHeading: "Perguntas frequentes", relatedHeading: "Continue a explorar", home: "Início", calc: "A calculadora completa", tableHeading: "Como se reparte nos grandes países",
    tableIntro: "Parte do total detida por cada grupo de adultos (dados do WID).", head: ["País", "1% do topo", "10% do topo", "40% do meio", "50% de baixo"],
    dataSentence: "Em {country}, os 10% do topo dos adultos detêm {top10} do património privado, o 1% do topo {top1} e a metade inferior {bottom50} (WID, {year}).",
    dataSentenceIncome: "Em {country}, os 10% do topo dos adultos recebem {top10} do rendimento antes de impostos e a metade inferior {bottom50} (WID).",
    faq: ["Os meus dados são enviados para algum lado?", "Não. O cálculo é feito no seu navegador e nada do que escreve é guardado ou transmitido.", "Qual é a precisão?", "É uma estimativa com base na World Inequality Database para o ano indicado. Não é aconselhamento financeiro.", "É por adulto ou por agregado?", "O WID mede por adulto, repartindo o património do agregado por igual entre os membros adultos."],
    methodHeading: "Fontes e limites", methodText: "Os números vêm do WID.world e são mostrados com o respetivo ano. Os inquéritos falham os agregados mais ricos, por isso o WID combina-os com dados fiscais e contas nacionais; continuam a ser estimativas." },
  it: { faqHeading: "Domande frequenti", relatedHeading: "Continua a esplorare", home: "Home", calc: "Il calcolatore completo", tableHeading: "Come si distribuisce nei grandi Paesi",
    tableIntro: "Quota del totale detenuta da ciascun gruppo di adulti (dati WID).", head: ["Paese", "1% superiore", "10% superiore", "40% centrale", "50% inferiore"],
    dataSentence: "In {country}, il 10% superiore degli adulti detiene il {top10} della ricchezza privata, l'1% superiore il {top1} e la metà inferiore il {bottom50} (WID, {year}).",
    dataSentenceIncome: "In {country}, il 10% superiore degli adulti riceve il {top10} del reddito al lordo delle imposte e la metà inferiore il {bottom50} (WID).",
    faq: ["I miei dati vengono inviati da qualche parte?", "No. Il calcolo avviene nel tuo browser e ciò che scrivi non viene salvato né trasmesso.", "Quanto è accurato?", "È una stima basata sulla World Inequality Database per l'anno indicato. Non è consulenza finanziaria.", "Per adulto o per famiglia?", "WID misura per adulto, ripartendo equamente il patrimonio familiare tra i membri adulti."],
    methodHeading: "Fonti e limiti", methodText: "Le cifre provengono da WID.world e sono mostrate con il loro anno. Le indagini non colgono le famiglie più ricche, quindi WID le combina con dati fiscali e conti nazionali; restano comunque stime." },
};
