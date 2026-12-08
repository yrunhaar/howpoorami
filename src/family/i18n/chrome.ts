/**
 * UI strings for the family chrome (header, footer, theme and locale menus).
 * Identical in all three sites, so they live here rather than in each
 * site's dictionary. Site-specific labels (nav items, page titles) are passed
 * in as props by the site.
 */
import type { LocaleCode } from "./locales";

export interface ChromeStrings {
  readonly familyAria: string;
  readonly lensPoor: string;
  readonly lensGreen: string;
  readonly lensAfford: string;
  readonly youAreHere: string;
  readonly mainNav: string;
  readonly menuOpen: string;
  readonly menuClose: string;
  readonly themeGroup: string;
  readonly themeSystem: string;
  readonly themeLight: string;
  readonly themeDark: string;
  readonly language: string;
  readonly explore: string;
  readonly dataMethod: string;
  readonly about: string;
  readonly sources: string;
  readonly dataUpdated: string;
}

export const CHROME: Readonly<Record<LocaleCode, ChromeStrings>> = {
  en: {
    familyAria: "The how* family of sites",
    lensPoor: "Where your income and wealth rank",
    lensGreen: "How big your carbon footprint is",
    lensAfford: "How affordable housing is",
    youAreHere: "You are here",
    mainNav: "Main navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    themeGroup: "Colour theme",
    themeSystem: "System",
    themeLight: "Light",
    themeDark: "Dark",
    language: "Language",
    explore: "Explore",
    dataMethod: "Data and method",
    about: "About",
    sources: "Sources",
    dataUpdated: "Data updated",
  },
  es: {
    familyAria: "La familia de sitios how*",
    lensPoor: "Dónde se sitúan tus ingresos y tu patrimonio",
    lensGreen: "Qué tan grande es tu huella de carbono",
    lensAfford: "Qué tan accesible es la vivienda",
    youAreHere: "Estás aquí",
    mainNav: "Navegación principal",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    themeGroup: "Tema de color",
    themeSystem: "Sistema",
    themeLight: "Claro",
    themeDark: "Oscuro",
    language: "Idioma",
    explore: "Explorar",
    dataMethod: "Datos y método",
    about: "Acerca de",
    sources: "Fuentes",
    dataUpdated: "Datos actualizados",
  },
  de: {
    familyAria: "Die how*-Seitenfamilie",
    lensPoor: "Wo Einkommen und Vermögen liegen",
    lensGreen: "Wie groß der CO₂-Fußabdruck ist",
    lensAfford: "Wie bezahlbar Wohnen ist",
    youAreHere: "Sie sind hier",
    mainNav: "Hauptnavigation",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    themeGroup: "Farbschema",
    themeSystem: "System",
    themeLight: "Hell",
    themeDark: "Dunkel",
    language: "Sprache",
    explore: "Entdecken",
    dataMethod: "Daten und Methode",
    about: "Über",
    sources: "Quellen",
    dataUpdated: "Daten aktualisiert",
  },
  fr: {
    familyAria: "La famille de sites how*",
    lensPoor: "Où se situent vos revenus et votre patrimoine",
    lensGreen: "Quelle est l'ampleur de votre empreinte carbone",
    lensAfford: "Quel est le coût du logement",
    youAreHere: "Vous êtes ici",
    mainNav: "Navigation principale",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    themeGroup: "Thème de couleur",
    themeSystem: "Système",
    themeLight: "Clair",
    themeDark: "Sombre",
    language: "Langue",
    explore: "Explorer",
    dataMethod: "Données et méthode",
    about: "À propos",
    sources: "Sources",
    dataUpdated: "Données mises à jour",
  },
  pt: {
    familyAria: "A família de sites how*",
    lensPoor: "Onde ficam o seu rendimento e património",
    lensGreen: "Qual é o tamanho da sua pegada de carbono",
    lensAfford: "Quão acessível é a habitação",
    youAreHere: "Você está aqui",
    mainNav: "Navegação principal",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    themeGroup: "Tema de cores",
    themeSystem: "Sistema",
    themeLight: "Claro",
    themeDark: "Escuro",
    language: "Idioma",
    explore: "Explorar",
    dataMethod: "Dados e método",
    about: "Sobre",
    sources: "Fontes",
    dataUpdated: "Dados atualizados",
  },
  it: {
    familyAria: "La famiglia di siti how*",
    lensPoor: "Dove si collocano reddito e patrimonio",
    lensGreen: "Quanto è grande la tua impronta di carbonio",
    lensAfford: "Quanto è accessibile la casa",
    youAreHere: "Sei qui",
    mainNav: "Navigazione principale",
    menuOpen: "Apri il menu",
    menuClose: "Chiudi il menu",
    themeGroup: "Tema colore",
    themeSystem: "Sistema",
    themeLight: "Chiaro",
    themeDark: "Scuro",
    language: "Lingua",
    explore: "Esplora",
    dataMethod: "Dati e metodo",
    about: "Informazioni",
    sources: "Fonti",
    dataUpdated: "Dati aggiornati",
  },
  ja: {
    familyAria: "how* サイトファミリー",
    lensPoor: "収入と資産の位置づけ",
    lensGreen: "カーボンフットプリントの大きさ",
    lensAfford: "住宅の買いやすさ",
    youAreHere: "現在のサイト",
    mainNav: "メインナビゲーション",
    menuOpen: "メニューを開く",
    menuClose: "メニューを閉じる",
    themeGroup: "カラーテーマ",
    themeSystem: "システム",
    themeLight: "ライト",
    themeDark: "ダーク",
    language: "言語",
    explore: "探す",
    dataMethod: "データと手法",
    about: "概要",
    sources: "出典",
    dataUpdated: "データ更新日",
  },
  "zh-cn": {
    familyAria: "how* 网站家族",
    lensPoor: "你的收入与财富处于什么位置",
    lensGreen: "你的碳足迹有多大",
    lensAfford: "住房负担得起吗",
    youAreHere: "当前网站",
    mainNav: "主导航",
    menuOpen: "打开菜单",
    menuClose: "关闭菜单",
    themeGroup: "颜色主题",
    themeSystem: "跟随系统",
    themeLight: "浅色",
    themeDark: "深色",
    language: "语言",
    explore: "探索",
    dataMethod: "数据与方法",
    about: "关于",
    sources: "数据来源",
    dataUpdated: "数据更新于",
  },
};
