/** Localized copy for the generated /data and /changelog pages and the methodology data section. */
import type { LocaleCode } from "./locales";

export interface DataPagesCopy {
  readonly home: string;
  readonly otherLenses: string;
  readonly data: {
    readonly title: string; readonly description: string; readonly h1: string; readonly intro: string;
    readonly cols: { readonly dataset: string; readonly source: string; readonly licence: string; readonly latest: string; readonly updated: string; readonly checked: string; readonly version: string };
    readonly cadence: string; readonly cite: string;
  };
  readonly changelog: {
    readonly title: string; readonly description: string; readonly h1: string; readonly intro: string;
    readonly added: string; readonly updated: string; readonly rows: string; readonly feed: string; readonly empty: string;
  };
  readonly method: {
    readonly sourcesHeading: string; readonly sourcesIntro: string;
    readonly widPipHeading: string; readonly widPip: string;
    readonly pppHeading: string; readonly ppp: string;
    readonly upratingHeading: string; readonly uprating: string;
  };
}

export const DATA_PAGES: Readonly<Record<LocaleCode, DataPagesCopy>> = {
  en: {
    otherLenses: "Same country, other lenses",
    home: "Home",
    data: {
      title: "Data and sources", description: "Every dataset behind the calculators: publisher, licence, latest year, last update and version, with citations.",
      h1: "Data and sources", intro: "Each figure on this site comes from one of the open datasets below. The table is generated from our source registry and the provenance of the last refresh.",
      cols: { dataset: "Dataset", source: "Publisher", licence: "Licence", latest: "Latest year", updated: "Updated", checked: "Checked", version: "Version" },
      cadence: "Refresh cadence", cite: "Cite as",
    },
    changelog: {
      title: "Data changelog", description: "When each dataset was added or refreshed, with row counts and versions.",
      h1: "Data changelog", intro: "A dated record of every dataset refresh, newest first.",
      added: "Added", updated: "Updated", rows: "rows", feed: "RSS feed", empty: "No changes recorded yet.",
    },
    method: {
      sourcesHeading: "Sources and vintages", sourcesIntro: "Generated from the source registry; each row shows the latest year and the version retrieved.",
      widPipHeading: "WID and the World Bank PIP",
      widPip: "WID.world combines surveys, tax records and national accounts to estimate income and wealth shares per adult, so its top shares are usually higher. The World Bank Poverty and Inequality Platform (PIP) reports household survey incomes or consumption per person, which understates the top. Where WID has no income series we show PIP and label the concept on the page.",
      pppHeading: "Purchasing power parity (PPP)",
      ppp: "Market exchange rates compare currencies; PPP factors compare what money buys. We convert local amounts to international dollars with World Bank and WID PPP factors of the same year, so countries are comparable in real terms.",
      upratingHeading: "Uprating to today",
      uprating: "Distribution data is published with a lag of one or more years. We carry values forward to the current year with consumer price inflation (World Bank CPI), and show the original year next to every figure.",
    },
  },
  es: {
    otherLenses: "Mismo país, otras perspectivas",
    home: "Inicio",
    data: {
      title: "Datos y fuentes", description: "Todos los conjuntos de datos de las calculadoras: editor, licencia, último año, actualización y versión, con citas.",
      h1: "Datos y fuentes", intro: "Cada cifra de este sitio procede de uno de los conjuntos de datos abiertos siguientes. La tabla se genera a partir de nuestro registro de fuentes y de la procedencia de la última actualización.",
      cols: { dataset: "Conjunto", source: "Editor", licence: "Licencia", latest: "Último año", updated: "Actualizado", checked: "Comprobado", version: "Versión" },
      cadence: "Frecuencia de actualización", cite: "Citar como",
    },
    changelog: {
      title: "Registro de cambios de datos", description: "Cuándo se añadió o actualizó cada conjunto de datos, con número de filas y versiones.",
      h1: "Registro de cambios de datos", intro: "Un registro fechado de cada actualización, de la más reciente a la más antigua.",
      added: "Añadido", updated: "Actualizado", rows: "filas", feed: "Canal RSS", empty: "Aún no hay cambios registrados.",
    },
    method: {
      sourcesHeading: "Fuentes y versiones", sourcesIntro: "Generado a partir del registro de fuentes; cada fila muestra el último año y la versión obtenida.",
      widPipHeading: "WID y la PIP del Banco Mundial",
      widPip: "WID.world combina encuestas, registros fiscales y cuentas nacionales para estimar la renta y el patrimonio por adulto, por lo que sus participaciones superiores suelen ser mayores. La Plataforma de Pobreza y Desigualdad (PIP) del Banco Mundial publica ingresos o consumo de los hogares por persona, que subestima la cima. Donde WID no tiene serie de renta mostramos PIP e indicamos el concepto en la página.",
      pppHeading: "Paridad de poder adquisitivo (PPA)",
      ppp: "Los tipos de cambio de mercado comparan monedas; los factores PPA comparan lo que se puede comprar. Convertimos los importes locales a dólares internacionales con factores PPA del Banco Mundial y de WID del mismo año.",
      upratingHeading: "Actualización al presente",
      uprating: "Los datos de distribución se publican con uno o más años de retraso. Los llevamos al año actual con la inflación de precios al consumo (IPC del Banco Mundial) y mostramos el año original junto a cada cifra.",
    },
  },
  de: {
    otherLenses: "Dasselbe Land, andere Blickwinkel",
    home: "Start",
    data: {
      title: "Daten und Quellen", description: "Alle Datensätze hinter den Rechnern: Herausgeber, Lizenz, letztes Jahr, Aktualisierung und Version, mit Zitaten.",
      h1: "Daten und Quellen", intro: "Jede Zahl auf dieser Seite stammt aus einem der offenen Datensätze unten. Die Tabelle wird aus unserem Quellenregister und der Herkunft der letzten Aktualisierung erzeugt.",
      cols: { dataset: "Datensatz", source: "Herausgeber", licence: "Lizenz", latest: "Letztes Jahr", updated: "Aktualisiert", checked: "Geprüft", version: "Version" },
      cadence: "Aktualisierungsrhythmus", cite: "Zitieren als",
    },
    changelog: {
      title: "Daten-Changelog", description: "Wann jeder Datensatz hinzugefügt oder aktualisiert wurde, mit Zeilenzahl und Version.",
      h1: "Daten-Changelog", intro: "Ein datiertes Protokoll jeder Aktualisierung, neueste zuerst.",
      added: "Hinzugefügt", updated: "Aktualisiert", rows: "Zeilen", feed: "RSS-Feed", empty: "Noch keine Änderungen verzeichnet.",
    },
    method: {
      sourcesHeading: "Quellen und Stände", sourcesIntro: "Aus dem Quellenregister erzeugt; jede Zeile zeigt das letzte Jahr und die abgerufene Version.",
      widPipHeading: "WID und die PIP der Weltbank",
      widPip: "WID.world verbindet Umfragen, Steuerdaten und volkswirtschaftliche Gesamtrechnung, um Einkommen und Vermögen je Erwachsenem zu schätzen; die Spitzenanteile fallen daher meist höher aus. Die Poverty and Inequality Platform (PIP) der Weltbank weist Haushaltseinkommen oder Konsum pro Person aus Umfragen aus und unterschätzt die Spitze. Wo WID keine Einkommensreihe hat, zeigen wir PIP und nennen das Konzept auf der Seite.",
      pppHeading: "Kaufkraftparität (KKP)",
      ppp: "Marktwechselkurse vergleichen Währungen, KKP-Faktoren vergleichen, was Geld kauft. Wir rechnen lokale Beträge mit KKP-Faktoren von Weltbank und WID desselben Jahres in internationale Dollar um.",
      upratingHeading: "Fortschreibung auf heute",
      uprating: "Verteilungsdaten erscheinen mit ein oder mehr Jahren Verzögerung. Wir schreiben sie mit der Verbraucherpreisinflation (CPI der Weltbank) ins laufende Jahr fort und zeigen das Ursprungsjahr neben jeder Zahl.",
    },
  },
  fr: {
    otherLenses: "Même pays, autres angles",
    home: "Accueil",
    data: {
      title: "Données et sources", description: "Tous les jeux de données derrière les calculateurs : éditeur, licence, dernière année, mise à jour et version, avec citations.",
      h1: "Données et sources", intro: "Chaque chiffre de ce site provient de l'un des jeux de données ouverts ci-dessous. Le tableau est généré à partir de notre registre de sources et de la provenance de la dernière actualisation.",
      cols: { dataset: "Jeu de données", source: "Éditeur", licence: "Licence", latest: "Dernière année", updated: "Mis à jour", checked: "Vérifié", version: "Version" },
      cadence: "Fréquence d'actualisation", cite: "Citer comme",
    },
    changelog: {
      title: "Journal des données", description: "Quand chaque jeu de données a été ajouté ou actualisé, avec nombre de lignes et versions.",
      h1: "Journal des données", intro: "Un historique daté de chaque actualisation, du plus récent au plus ancien.",
      added: "Ajouté", updated: "Mis à jour", rows: "lignes", feed: "Flux RSS", empty: "Aucun changement enregistré pour l'instant.",
    },
    method: {
      sourcesHeading: "Sources et millésimes", sourcesIntro: "Généré à partir du registre de sources ; chaque ligne indique la dernière année et la version récupérée.",
      widPipHeading: "WID et la PIP de la Banque mondiale",
      widPip: "WID.world combine enquêtes, données fiscales et comptes nationaux pour estimer revenu et patrimoine par adulte ; ses parts du haut sont donc généralement plus élevées. La Poverty and Inequality Platform (PIP) de la Banque mondiale publie des revenus ou consommations par personne issus d'enquêtes auprès des ménages, qui sous-estiment le sommet. Quand WID n'a pas de série de revenu, nous affichons PIP et nommons le concept sur la page.",
      pppHeading: "Parité de pouvoir d'achat (PPA)",
      ppp: "Les taux de change comparent les monnaies ; les facteurs PPA comparent ce que l'argent achète. Nous convertissons les montants locaux en dollars internationaux avec les facteurs PPA de la Banque mondiale et de WID de la même année.",
      upratingHeading: "Mise à jour à aujourd'hui",
      uprating: "Les données de distribution sont publiées avec un an de retard ou plus. Nous les portons à l'année en cours avec l'inflation des prix à la consommation (IPC Banque mondiale) et affichons l'année d'origine à côté de chaque chiffre.",
    },
  },
  "zh-cn": {
    otherLenses: "同一国家,其他视角",
    home: "首页",
    data: {
      title: "数据与来源", description: "计算器背后的全部数据集:发布机构、许可、最新年份、更新时间与版本,附引用格式。",
      h1: "数据与来源", intro: "本站每个数字都来自下列开放数据集。此表由我们的来源登记册和最近一次更新的出处记录自动生成。",
      cols: { dataset: "数据集", source: "发布机构", licence: "许可", latest: "最新年份", updated: "更新于", checked: "核查于", version: "版本" },
      cadence: "更新频率", cite: "引用格式",
    },
    changelog: {
      title: "数据更新日志", description: "每个数据集何时新增或更新,含行数与版本。",
      h1: "数据更新日志", intro: "每次数据更新的带日期记录,由新到旧。",
      added: "新增", updated: "更新", rows: "行", feed: "RSS 订阅", empty: "暂无变更记录。",
    },
    method: {
      sourcesHeading: "来源与版本", sourcesIntro: "由来源登记册生成;每行显示最新年份和获取的版本。",
      widPipHeading: "WID 与世界银行 PIP",
      widPip: "WID.world 结合住户调查、税收记录和国民账户,估算每位成年人的收入和财富份额,因此顶层占比通常更高。世界银行贫困与不平等平台(PIP)公布基于住户调查的人均收入或消费,会低估顶层。WID 没有收入序列时,我们显示 PIP,并在页面上标明口径。",
      pppHeading: "购买力平价(PPP)",
      ppp: "市场汇率比较货币,PPP 因子比较货币能买到什么。我们用同一年份的世界银行和 WID PPP 因子把本币金额换算为国际美元。",
      upratingHeading: "更新至当前",
      uprating: "分配数据通常滞后一年或更久发布。我们用消费者价格通胀(世界银行 CPI)将数值推算到当年,并在每个数字旁标明原始年份。",
    },
  },
  ja: {
    otherLenses: "同じ国、別の視点",
    home: "ホーム",
    data: {
      title: "データと出典", description: "計算ツールの元になる全データセット。提供機関、ライセンス、最新年、更新日、バージョン、引用形式。",
      h1: "データと出典", intro: "このサイトの数値はすべて、以下のオープンデータに基づきます。この表は出典レジストリと最新の取得記録から自動生成しています。",
      cols: { dataset: "データセット", source: "提供機関", licence: "ライセンス", latest: "最新年", updated: "更新日", checked: "確認日", version: "バージョン" },
      cadence: "更新頻度", cite: "引用形式",
    },
    changelog: {
      title: "データ更新履歴", description: "各データセットの追加・更新日と、行数・バージョン。",
      h1: "データ更新履歴", intro: "データ更新の日付付き記録です(新しい順)。",
      added: "追加", updated: "更新", rows: "行", feed: "RSSフィード", empty: "まだ記録された変更はありません。",
    },
    method: {
      sourcesHeading: "出典とバージョン", sourcesIntro: "出典レジストリから生成。各行に最新年と取得したバージョンを示します。",
      widPipHeading: "WID と世界銀行 PIP",
      widPip: "WID.world は調査、税務記録、国民経済計算を組み合わせて成人1人あたりの所得・資産シェアを推計するため、上位シェアは高めに出ます。世界銀行の貧困・不平等プラットフォーム(PIP)は世帯調査に基づく1人あたり所得または消費を示し、最上位を過小に捉えます。WID に所得系列がない国では PIP を表示し、ページ上で概念を明記します。",
      pppHeading: "購買力平価(PPP)",
      ppp: "市場為替レートは通貨を比べ、PPP係数はお金で買えるものを比べます。同じ年の世界銀行とWIDのPPP係数で、現地通貨額を国際ドルに換算します。",
      upratingHeading: "現在への補正",
      uprating: "分配データの公表は1年以上遅れます。消費者物価上昇率(世界銀行CPI)で当年に補正し、各数値の横に元の年を表示します。",
    },
  },
  pt: {
    otherLenses: "Mesmo país, outras perspetivas",
    home: "Início",
    data: {
      title: "Dados e fontes", description: "Todos os conjuntos de dados por trás das calculadoras: editor, licença, último ano, atualização e versão, com citações.",
      h1: "Dados e fontes", intro: "Cada número deste site vem de um dos conjuntos de dados abertos abaixo. A tabela é gerada a partir do nosso registo de fontes e da proveniência da última atualização.",
      cols: { dataset: "Conjunto", source: "Editor", licence: "Licença", latest: "Último ano", updated: "Atualizado", checked: "Verificado", version: "Versão" },
      cadence: "Frequência de atualização", cite: "Citar como",
    },
    changelog: {
      title: "Registo de alterações de dados", description: "Quando cada conjunto de dados foi adicionado ou atualizado, com número de linhas e versões.",
      h1: "Registo de alterações de dados", intro: "Um registo datado de cada atualização, do mais recente para o mais antigo.",
      added: "Adicionado", updated: "Atualizado", rows: "linhas", feed: "Feed RSS", empty: "Ainda sem alterações registadas.",
    },
    method: {
      sourcesHeading: "Fontes e versões", sourcesIntro: "Gerado a partir do registo de fontes; cada linha mostra o último ano e a versão obtida.",
      widPipHeading: "WID e a PIP do Banco Mundial",
      widPip: "O WID.world combina inquéritos, registos fiscais e contas nacionais para estimar rendimento e riqueza por adulto, pelo que as partes do topo costumam ser maiores. A Plataforma de Pobreza e Desigualdade (PIP) do Banco Mundial publica rendimento ou consumo por pessoa a partir de inquéritos aos agregados, o que subestima o topo. Onde o WID não tem série de rendimento mostramos a PIP e indicamos o conceito na página.",
      pppHeading: "Paridade de poder de compra (PPC)",
      ppp: "As taxas de câmbio comparam moedas; os fatores PPC comparam o que o dinheiro compra. Convertemos valores locais em dólares internacionais com fatores PPC do Banco Mundial e do WID do mesmo ano.",
      upratingHeading: "Atualização para hoje",
      uprating: "Os dados de distribuição são publicados com um ou mais anos de atraso. Levamo-los ao ano corrente com a inflação dos preços no consumidor (IPC do Banco Mundial) e mostramos o ano original junto a cada valor.",
    },
  },
  it: {
    otherLenses: "Stesso paese, altre prospettive",
    home: "Home",
    data: {
      title: "Dati e fonti", description: "Tutti i dataset dietro i calcolatori: editore, licenza, ultimo anno, aggiornamento e versione, con citazioni.",
      h1: "Dati e fonti", intro: "Ogni cifra di questo sito proviene da uno dei dataset aperti qui sotto. La tabella è generata dal nostro registro delle fonti e dalla provenienza dell'ultimo aggiornamento.",
      cols: { dataset: "Dataset", source: "Editore", licence: "Licenza", latest: "Ultimo anno", updated: "Aggiornato", checked: "Verificato", version: "Versione" },
      cadence: "Frequenza di aggiornamento", cite: "Citare come",
    },
    changelog: {
      title: "Registro delle modifiche ai dati", description: "Quando ogni dataset è stato aggiunto o aggiornato, con numero di righe e versioni.",
      h1: "Registro delle modifiche ai dati", intro: "Un registro datato di ogni aggiornamento, dal più recente.",
      added: "Aggiunto", updated: "Aggiornato", rows: "righe", feed: "Feed RSS", empty: "Nessuna modifica registrata finora.",
    },
    method: {
      sourcesHeading: "Fonti e versioni", sourcesIntro: "Generato dal registro delle fonti; ogni riga mostra l'ultimo anno e la versione ottenuta.",
      widPipHeading: "WID e la PIP della Banca Mondiale",
      widPip: "WID.world combina indagini, dati fiscali e conti nazionali per stimare reddito e ricchezza per adulto, quindi le quote più alte risultano di solito maggiori. La Poverty and Inequality Platform (PIP) della Banca Mondiale pubblica redditi o consumi pro capite da indagini sulle famiglie, che sottostimano il vertice. Dove WID non ha una serie di reddito mostriamo PIP e indichiamo il concetto nella pagina.",
      pppHeading: "Parità di potere d'acquisto (PPA)",
      ppp: "I tassi di cambio di mercato confrontano le valute; i fattori PPA confrontano ciò che il denaro compra. Convertiamo gli importi locali in dollari internazionali con fattori PPA di Banca Mondiale e WID dello stesso anno.",
      upratingHeading: "Adeguamento a oggi",
      uprating: "I dati di distribuzione escono con uno o più anni di ritardo. Li portiamo all'anno corrente con l'inflazione dei prezzi al consumo (CPI Banca Mondiale) e mostriamo l'anno originale accanto a ogni cifra.",
    },
  },
};
