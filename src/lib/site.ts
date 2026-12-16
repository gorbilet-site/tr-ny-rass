export const site = {
  name: "Новый год в новом городе",
  brand: "Горбилет",
  tagline: "Декабрь и январь — время для путешествий",
  lead: "Идеи и билеты для зимних поездок",
  description:
    "Куда поехать на январские каникулы. Москва, Петербург, Калининград, Казань и Нижний Новгород с идеями для поездки и экскурсиями со скидками от Горбилета.",
  // Боевой домен сателлита. Можно задать через переменную окружения NEXT_PUBLIC_SITE_URL
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gorbilet-site.github.io/tr-ny-rass",
  gorbilet: "https://gorbilet.ru/?utm_source=vk&utm_medium=rassilka_tr&utm_campaign=other_newyear_tr&utm_content=home",
} as const;

/**
 * UTM-разметка рассылки Туриста.
 */
export const utm = {
  source: "vk",
  medium: "rassilka_tr",
} as const;

export type GuideCity = "msk" | "spb" | "kaliningrad" | "kazan" | "nn";
export type Campaign =
  | "peshexcursion_msk" | "spektakl_msk" | "korabli_msk"
  | "avtexcursion_spb" | "kareliya_spb" | "spektakl_spb" | "tury_spb" | "other_spb"
  | "kaliningrad" | "kazan" | "nn" | "lead";

/** Последняя часть ссылки без слэшей, например ekskursija-peshkom-po-amalienau */
export function lastSegment(url: string) {
  const path = new URL(url).pathname.split("/").filter(Boolean);
  return path[path.length - 1] ?? "home";
}

/** Кампания определяет категорию предложения, term — город новогоднего гида. */
export function withUtm(url: string, city: GuideCity, campaign: Campaign, content?: string) {
  const u = new URL(url);
  u.searchParams.set("utm_source", utm.source);
  u.searchParams.set("utm_medium", utm.medium);
  u.searchParams.set("utm_campaign", campaign);
  u.searchParams.set("utm_content", content ?? lastSegment(url));
  u.searchParams.set("utm_term", `newyear_${city}`);
  return u.toString();
}

export const contacts = {
  email: "info@gorbilet.com",
  telegram: "https://t.me/Gorbilet_podderzka_bot",
  vk: "https://vk.ru/gorbilet_travel",
  max: "https://max.ru/id7813296237_bot",
  tickets: "https://tickets.gorbilet.ru",
} as const;

export const nav = [
  { href: "/#kuda", label: "Куда поехать" },
  { href: "/#tury", label: "Туры" },
  { href: "/o-proekte", label: "О проекте" },
  { href: "/kontakty", label: "Контакты" },
] as const;
