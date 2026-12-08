/** Home page editorial copy (hero, purpose, manifesto, quote labels) for all eight locales. English is canonical. */
import type { LocaleCode } from "@family/i18n/locales";

export interface HomeCopy {
  readonly eyebrow: string;
  readonly heroValue: string;
  readonly heroSub: string;
  readonly cta: string;
  readonly ctaSecondary: string;
  readonly purposeHeading: string;
  readonly purpose: readonly string[];
  readonly learnHeading: string;
  readonly learn: readonly string[];
  readonly poorHeading: string;
  readonly poor: readonly string[];
  readonly beliefLink: string;
  readonly sourceLabel: string;
  readonly otherWays: string;
}

export const HOME_COPY: Readonly<Record<LocaleCode, HomeCopy>> = {
  en: {
    eyebrow: "INCOME & WEALTH",
    heroValue: "See where your income or wealth places you in your country and the world, and how wide the gap really is.",
    heroSub: "Most of us are neither poor nor rich in our own eyes. The numbers tell a fuller story. Enter what you earn or own; it is calculated in your browser and never leaves it.",
    cta: "Show my position",
    ctaSecondary: "What do we mean by poor?",
    purposeHeading: "Why this site exists",
    purpose: [
      "Inequality is usually described with numbers that are hard to feel: Gini coefficients, quintile tables, shares of national income. This site turns those statistics into one personal, concrete answer: where you stand, among everyone in your country and in the world.",
      "Then it shows what that position means: how much the bottom half holds, where the middle really is, and how far the top 1% has pulled away. We built it to teach, not to judge. Every figure comes from public research datasets, is labelled with its year, and links to its source, so you can check our work, use it in a classroom, or argue with it on solid ground.",
    ],
    learnHeading: "What you will learn",
    learn: ["How your income and your wealth rank, and why those two rankings often differ.", "How much of all wealth the bottom half, the middle and the top 1% hold.", "How the gap changed since 1980, with the source and year for every figure."],
    poorHeading: "What we mean by “poor”",
    poor: [
      "Most people who use this site are not poor in the everyday sense. Many are comfortable; some are very well off. That is fine, and you are welcome here. The question in our name is not a verdict on you. It is a way of asking how wealth is shared, and the honest answer is: less and less evenly.",
      "In many countries the bottom half of adults hold only a few per cent of all private wealth, while the richest 1% hold a quarter to a third or more. Those shares have grown since the 1980s. Researchers link that rise to choices about tax, wages, housing and inheritance, not to sudden changes in how hard people work.",
      "We believe everyone deserves enough to live with dignity, and that fortunes on the scale now seen at the very top, existing alongside real hardship, are neither earned in proportion nor fair. You do not have to agree. We show the data so you can decide for yourself, whatever your own number turns out to be.",
    ],
    beliefLink: "What we believe",
    sourceLabel: "Source",
    otherWays: "Other ways to ask",
  },
  es: {
    eyebrow: "INGRESOS Y PATRIMONIO",
    heroValue: "Descubre dónde te sitúan tus ingresos o tu patrimonio en tu país y en el mundo, y qué tan grande es realmente la brecha.",
    heroSub: "La mayoría no nos vemos ni pobres ni ricos. Los datos cuentan una historia más completa. Introduce lo que ganas o tienes: se calcula en tu navegador y nunca sale de él.",
    cta: "Mostrar mi posición",
    ctaSecondary: "¿Qué entendemos por pobre?",
    purposeHeading: "Por qué existe este sitio",
    purpose: [
      "La desigualdad suele describirse con cifras difíciles de sentir: coeficientes de Gini, tablas de quintiles, porcentajes de la renta nacional. Este sitio convierte esas estadísticas en una respuesta personal y concreta: dónde estás entre todos los habitantes de tu país y del mundo.",
      "Después muestra qué significa esa posición: cuánto posee la mitad inferior, dónde está realmente el centro y cuánto se ha alejado el 1% superior. Lo creamos para enseñar, no para juzgar. Cada cifra procede de bases de datos públicas de investigación, indica su año y enlaza a su fuente, para que puedas comprobarlo, usarlo en clase o debatirlo con datos sólidos.",
    ],
    learnHeading: "Qué aprenderás",
    learn: ["Cómo se sitúan tus ingresos y tu patrimonio, y por qué esas dos posiciones suelen diferir.", "Qué parte de toda la riqueza tienen la mitad inferior, el centro y el 1% superior.", "Cómo ha cambiado la brecha desde 1980, con fuente y año para cada cifra."],
    poorHeading: "Qué entendemos por «pobre»",
    poor: [
      "La mayoría de quienes usan este sitio no son pobres en el sentido cotidiano. Muchos viven con holgura y algunos muy bien. No pasa nada, eres bienvenido. La pregunta de nuestro nombre no es un veredicto sobre ti, sino una forma de preguntar cómo se reparte la riqueza, y la respuesta honesta es: cada vez menos por igual.",
      "En muchos países la mitad inferior de los adultos posee apenas unos puntos porcentuales de toda la riqueza privada, mientras que el 1% más rico posee entre una cuarta parte y un tercio o más. Esas proporciones han crecido desde los años ochenta. Los investigadores lo vinculan con decisiones sobre impuestos, salarios, vivienda y herencias, no con cambios repentinos en el esfuerzo de las personas.",
      "Creemos que todas las personas merecen lo suficiente para vivir con dignidad, y que las fortunas de la escala que hoy se ve en la cima, junto a una dificultad real, ni se ganan en proporción ni son justas. No tienes que estar de acuerdo. Mostramos los datos para que decidas por ti mismo, sea cual sea tu cifra.",
    ],
    beliefLink: "En qué creemos",
    sourceLabel: "Fuente",
    otherWays: "Otras formas de preguntar",
  },
  de: {
    eyebrow: "EINKOMMEN & VERMÖGEN",
    heroValue: "Sieh, wo dich dein Einkommen oder Vermögen in deinem Land und weltweit einordnet und wie groß die Kluft wirklich ist.",
    heroSub: "Die meisten von uns halten sich weder für arm noch für reich. Die Zahlen erzählen mehr. Gib ein, was du verdienst oder besitzt; es wird in deinem Browser berechnet und verlässt ihn nie.",
    cta: "Meine Position zeigen",
    ctaSecondary: "Was meinen wir mit arm?",
    purposeHeading: "Warum es diese Seite gibt",
    purpose: [
      "Ungleichheit wird meist mit Zahlen beschrieben, die man schwer nachempfinden kann: Gini-Koeffizienten, Quintiltabellen, Anteile am Volkseinkommen. Diese Seite macht daraus eine persönliche, greifbare Antwort: wo du stehst, unter allen in deinem Land und in der Welt.",
      "Danach zeigt sie, was diese Position bedeutet: wie viel die untere Hälfte besitzt, wo die Mitte wirklich liegt und wie weit sich das oberste 1% abgesetzt hat. Wir wollen informieren, nicht urteilen. Jede Zahl stammt aus öffentlichen Forschungsdatensätzen, nennt ihr Jahr und verlinkt ihre Quelle, damit du alles prüfen, im Unterricht nutzen oder fundiert darüber streiten kannst.",
    ],
    learnHeading: "Das lernst du",
    learn: ["Wie dein Einkommen und dein Vermögen eingeordnet werden und warum beide Platzierungen oft abweichen.", "Wie viel des gesamten Vermögens die untere Hälfte, die Mitte und das oberste 1% besitzen.", "Wie sich die Kluft seit 1980 verändert hat, mit Quelle und Jahr für jede Zahl."],
    poorHeading: "Was wir mit „arm“ meinen",
    poor: [
      "Die meisten, die diese Seite nutzen, sind nicht arm im alltäglichen Sinn. Viele leben komfortabel, manche sehr wohlhabend. Das ist in Ordnung, du bist willkommen. Die Frage in unserem Namen ist kein Urteil über dich. Sie fragt, wie Vermögen verteilt ist, und die ehrliche Antwort lautet: immer ungleicher.",
      "In vielen Ländern besitzt die untere Hälfte der Erwachsenen nur wenige Prozent des privaten Vermögens, während das reichste 1% ein Viertel bis ein Drittel oder mehr hält. Diese Anteile sind seit den 1980er-Jahren gestiegen. Die Forschung führt das auf Entscheidungen bei Steuern, Löhnen, Wohnen und Erbschaften zurück, nicht auf plötzlich veränderten Arbeitseinsatz.",
      "Wir glauben, dass jeder genug zum würdevollen Leben verdient und dass Vermögen in der Größe, wie sie heute ganz oben zu sehen sind, neben echter Not weder verdient noch gerecht sind. Du musst nicht zustimmen. Wir zeigen die Daten, damit du selbst entscheidest, wie auch immer deine eigene Zahl aussieht.",
    ],
    beliefLink: "Was wir glauben",
    sourceLabel: "Quelle",
    otherWays: "Andere Wege zu fragen",
  },
  fr: {
    eyebrow: "REVENU ET PATRIMOINE",
    heroValue: "Voyez où votre revenu ou votre patrimoine vous place dans votre pays et dans le monde, et à quel point l'écart est réellement large.",
    heroSub: "La plupart d'entre nous ne se sentent ni pauvres ni riches. Les chiffres racontent une histoire plus complète. Saisissez ce que vous gagnez ou possédez : tout est calculé dans votre navigateur et n'en sort jamais.",
    cta: "Afficher ma position",
    ctaSecondary: "Que veut dire « pauvre » ici ?",
    purposeHeading: "Pourquoi ce site existe",
    purpose: [
      "Les inégalités sont souvent décrites par des chiffres difficiles à ressentir : coefficients de Gini, tableaux par quintiles, parts du revenu national. Ce site les transforme en une réponse personnelle et concrète : où vous vous situez, parmi tous les habitants de votre pays et du monde.",
      "Il montre ensuite ce que signifie cette position : ce que détient la moitié inférieure, où se trouve vraiment le milieu et à quel point le 1 % supérieur s'est détaché. Nous l'avons conçu pour éclairer, pas pour juger. Chaque chiffre provient de jeux de données publics, indique son année et renvoie à sa source, pour que vous puissiez vérifier, l'utiliser en classe ou en débattre sur des bases solides.",
    ],
    learnHeading: "Ce que vous apprendrez",
    learn: ["Comment se classent votre revenu et votre patrimoine, et pourquoi ces deux classements diffèrent souvent.", "Quelle part du patrimoine total détiennent la moitié inférieure, le milieu et le 1 % supérieur.", "Comment l'écart a évolué depuis 1980, avec la source et l'année de chaque chiffre."],
    poorHeading: "Ce que nous entendons par « pauvre »",
    poor: [
      "La plupart des visiteurs ne sont pas pauvres au sens courant. Beaucoup vivent à l'aise, certains très confortablement. Aucun problème, vous êtes les bienvenus. La question de notre nom n'est pas un verdict sur vous : c'est une façon de demander comment la richesse est partagée, et la réponse honnête est : de moins en moins également.",
      "Dans beaucoup de pays, la moitié inférieure des adultes ne détient que quelques pour cent du patrimoine privé, tandis que le 1 % le plus riche en détient d'un quart à un tiers, voire plus. Ces parts ont augmenté depuis les années 1980. Les chercheurs y voient l'effet de choix sur l'impôt, les salaires, le logement et l'héritage, pas de soudains changements d'effort.",
      "Nous croyons que chacun mérite assez pour vivre dans la dignité, et que des fortunes de l'ampleur observée aujourd'hui au sommet, à côté de difficultés bien réelles, ne sont ni gagnées en proportion ni justes. Vous n'êtes pas obligé d'être d'accord. Nous montrons les données pour que vous décidiez, quel que soit votre propre chiffre.",
    ],
    beliefLink: "Ce que nous croyons",
    sourceLabel: "Source",
    otherWays: "Autres façons de poser la question",
  },
  "zh-cn": {
    eyebrow: "收入与财富",
    heroValue: "看看你的收入或财富在本国和全世界处于什么位置，以及差距究竟有多大。",
    heroSub: "我们多数人既不觉得自己贫穷，也不觉得富有。数据能讲出更完整的故事。输入你的收入或资产，计算在浏览器内完成，数据不会离开你的设备。",
    cta: "查看我的位置",
    ctaSecondary: "我们所说的“贫穷”是什么意思？",
    purposeHeading: "为什么有这个网站",
    purpose: [
      "不平等通常用难以感受的数字来描述：基尼系数、五分位表、国民收入占比。本站把这些统计变成一个个人化、具体的答案：你在本国乃至全世界所有人中处于什么位置。",
      "然后说明这个位置意味着什么：较低的一半人持有多少，中间究竟在哪里，最富的1%拉开了多大距离。我们的目的是帮助理解，而不是评判。每个数字都来自公开研究数据集，标明年份并链接到来源，你可以核对、用于课堂，或以可靠依据展开讨论。",
    ],
    learnHeading: "你将了解",
    learn: ["你的收入和财富各排在哪里，以及两种排名为何常常不同。", "较低的一半、中间群体和最富1%各持有多少财富。", "自1980年以来差距如何变化，每个数字都有来源和年份。"],
    poorHeading: "我们所说的“贫穷”",
    poor: [
      "使用本站的大多数人并不贫穷，很多人生活宽裕，有些人非常富足。这没有问题，欢迎你来。我们名字中的问题不是对你的评判，而是在问财富是如何分配的，诚实的回答是：越来越不均。",
      "在许多国家，较低的一半成年人只持有全部私人财富的百分之几，而最富的1%持有四分之一到三分之一甚至更多。这些份额自20世纪80年代以来不断上升。研究者认为这与税收、工资、住房和继承方面的选择有关，而不是人们突然变得不那么努力。",
      "我们相信每个人都应有足够的资源体面生活，而如今顶层这种规模的财富与真实的困难并存，既不是按比例挣来的，也不公平。你不必同意。我们展示数据，让你自己判断，无论你的数字是多少。",
    ],
    beliefLink: "我们的信念",
    sourceLabel: "来源",
    otherWays: "其他提问方式",
  },
  ja: {
    eyebrow: "所得と資産",
    heroValue: "あなたの所得や資産が、自国と世界のどこに位置するのか、そして格差が実際にどれほど大きいのかを確かめましょう。",
    heroSub: "私たちの多くは、自分を貧しいとも豊かとも思っていません。数字はより詳しい姿を示します。収入や資産を入力してください。計算はお使いのブラウザ内で行われ、外部に送信されることはありません。",
    cta: "自分の位置を見る",
    ctaSecondary: "ここでの「貧しさ」とは？",
    purposeHeading: "このサイトの目的",
    purpose: [
      "不平等は、ジニ係数や五分位表、国民所得の配分といった実感しにくい数字で語られがちです。このサイトはそれらの統計を、あなた自身の具体的な答えに変えます。自国と世界のすべての人の中で、あなたがどこにいるのかを示します。",
      "そのうえで、その位置が意味することを示します。下位半分がどれだけ持っているか、本当の中央はどこか、上位1%がどれだけ離れたか。私たちは評価ではなく理解のためにこれを作りました。すべての数字は公開された研究データに基づき、年を明記し、出典へリンクしています。確認も、授業での活用も、根拠のある議論もできます。",
    ],
    learnHeading: "わかること",
    learn: ["所得と資産がそれぞれどの位置にあり、なぜ二つの順位がしばしば異なるのか。", "下位半分、中間層、上位1%が全資産のどれだけを持っているか。", "1980年以降に格差がどう変わったか。すべての数字に出典と年付き。"],
    poorHeading: "「貧しい」という言葉について",
    poor: [
      "このサイトを使う人の多くは、日常的な意味で貧しいわけではありません。余裕のある人も、とても裕福な人もいます。それで構いません。ようこそ。名前の問いはあなたへの評価ではなく、富がどのように分け合われているかを問うものです。正直な答えは、ますます偏っている、ということです。",
      "多くの国で、成人の下位半分が持つ民間資産は全体の数パーセントにすぎず、最も豊かな1%は4分の1から3分の1以上を持っています。この割合は1980年代以降に高まりました。研究者は、人々が急に働かなくなったからではなく、税、賃金、住宅、相続に関する選択が背景にあると見ています。",
      "私たちは、誰もが尊厳をもって暮らせるだけのものを持つべきであり、頂点に見られる規模の資産が現実の困窮と並んで存在することは、努力に見合うものでも公正でもないと考えます。同意する必要はありません。あなた自身の数字がどうであれ、判断できるようデータを示します。",
    ],
    beliefLink: "私たちの考え",
    sourceLabel: "出典",
    otherWays: "ほかの尋ね方",
  },
  pt: {
    eyebrow: "RENDA E PATRIMÔNIO",
    heroValue: "Veja onde sua renda ou seu patrimônio o colocam no seu país e no mundo, e quão grande é realmente a distância.",
    heroSub: "A maioria de nós não se vê nem pobre nem rica. Os números contam uma história mais completa. Informe o que você ganha ou possui: o cálculo é feito no seu navegador e nunca sai dele.",
    cta: "Mostrar minha posição",
    ctaSecondary: "O que queremos dizer com pobre?",
    purposeHeading: "Por que este site existe",
    purpose: [
      "A desigualdade costuma ser descrita com números difíceis de sentir: coeficientes de Gini, tabelas de quintis, parcelas da renda nacional. Este site transforma essas estatísticas em uma resposta pessoal e concreta: onde você está entre todos no seu país e no mundo.",
      "Depois mostra o que essa posição significa: quanto a metade de baixo possui, onde o meio realmente está e quanto o 1% do topo se distanciou. Criamos o site para ensinar, não para julgar. Cada número vem de bases de pesquisa públicas, traz o ano e leva à fonte, para você conferir, usar em sala de aula ou debater com bons argumentos.",
    ],
    learnHeading: "O que você vai aprender",
    learn: ["Como sua renda e seu patrimônio se posicionam e por que as duas posições costumam diferir.", "Quanto da riqueza total pertence à metade de baixo, ao meio e ao 1% do topo.", "Como a distância mudou desde 1980, com fonte e ano para cada número."],
    poorHeading: "O que queremos dizer com “pobre”",
    poor: [
      "A maioria de quem usa este site não é pobre no sentido cotidiano. Muitos vivem com conforto, alguns muito bem. Está tudo certo, você é bem-vindo. A pergunta do nosso nome não é um veredito sobre você: é uma forma de perguntar como a riqueza é repartida, e a resposta honesta é: de forma cada vez menos igual.",
      "Em muitos países a metade de baixo dos adultos detém apenas alguns por cento de toda a riqueza privada, enquanto o 1% mais rico detém de um quarto a um terço ou mais. Essas parcelas cresceram desde os anos 1980. Pesquisadores relacionam isso a escolhas sobre impostos, salários, moradia e herança, e não a mudanças repentinas no esforço das pessoas.",
      "Acreditamos que todos merecem o suficiente para viver com dignidade e que fortunas da escala hoje vista no topo, ao lado de dificuldades reais, não são ganhas na mesma proporção nem justas. Você não precisa concordar. Mostramos os dados para que você decida, qualquer que seja o seu número.",
    ],
    beliefLink: "No que acreditamos",
    sourceLabel: "Fonte",
    otherWays: "Outras formas de perguntar",
  },
  it: {
    eyebrow: "REDDITO E PATRIMONIO",
    heroValue: "Scopri dove ti collocano il tuo reddito o il tuo patrimonio nel tuo paese e nel mondo, e quanto è ampio davvero il divario.",
    heroSub: "La maggior parte di noi non si sente né povera né ricca. I numeri raccontano una storia più completa. Inserisci quanto guadagni o possiedi: il calcolo avviene nel tuo browser e non ne esce mai.",
    cta: "Mostra la mia posizione",
    ctaSecondary: "Cosa intendiamo per povero?",
    purposeHeading: "Perché esiste questo sito",
    purpose: [
      "La disuguaglianza si descrive di solito con numeri difficili da sentire: coefficienti di Gini, tabelle per quintili, quote del reddito nazionale. Questo sito li trasforma in una risposta personale e concreta: dove ti trovi tra tutti nel tuo paese e nel mondo.",
      "Poi mostra cosa significa quella posizione: quanto detiene la metà inferiore, dove si trova davvero il centro e quanto si è staccato l'1% più ricco. L'abbiamo creato per spiegare, non per giudicare. Ogni cifra viene da dataset di ricerca pubblici, indica il suo anno e rimanda alla fonte, così puoi verificare, usarla in classe o discuterla su basi solide.",
    ],
    learnHeading: "Cosa imparerai",
    learn: ["Come si collocano il tuo reddito e il tuo patrimonio e perché le due posizioni spesso differiscono.", "Quanta parte della ricchezza totale detengono la metà inferiore, il centro e l'1% più ricco.", "Come è cambiato il divario dal 1980, con fonte e anno per ogni cifra."],
    poorHeading: "Cosa intendiamo per «povero»",
    poor: [
      "La maggior parte di chi usa questo sito non è povera nel senso comune. Molti vivono bene, alcuni molto bene. Va benissimo, sei il benvenuto. La domanda nel nostro nome non è un verdetto su di te: è un modo per chiedere come è distribuita la ricchezza, e la risposta onesta è: sempre meno equamente.",
      "In molti paesi la metà inferiore degli adulti detiene solo pochi punti percentuali della ricchezza privata, mentre l'1% più ricco ne detiene da un quarto a un terzo o più. Queste quote sono cresciute dagli anni Ottanta. I ricercatori le collegano a scelte su tasse, salari, casa ed eredità, non a improvvisi cambiamenti nell'impegno delle persone.",
      "Crediamo che tutti meritino abbastanza per vivere con dignità e che patrimoni della scala oggi visibile al vertice, accanto a difficoltà reali, non siano guadagnati in proporzione né giusti. Non devi essere d'accordo. Mostriamo i dati perché tu decida da solo, qualunque sia il tuo numero.",
    ],
    beliefLink: "In cosa crediamo",
    sourceLabel: "Fonte",
    otherWays: "Altri modi di chiedere",
  },
};
