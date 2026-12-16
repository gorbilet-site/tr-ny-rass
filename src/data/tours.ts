import { withUtm } from "@/lib/site";

export type Tour = {
  title: string;
  /** Город назначения для маршрута «Петербург → …» */
  to: string;
  days: number;
  /** Скидка в процентах. null, если на странице тура она не указана */
  discount: number | null;
  discountUpTo?: boolean;
  price: string;
  dates: string;
  stops: string[];
  href: string;
  campaign: "tury_spb" | "other_spb";
};

/** Для всех туров город гида — Петербург, город отправления. */
export const tours: Tour[] = [
  {
    "title": "Новый год в сказочном Кёнигсберге",
    "to": "Калининград",
    "days": 4,
    "discount": 10,
    "stops": [
      "Калининград",
      "Светлогорск",
      "Зеленоградск"
    ],
    "href": "https://gorbilet.ru/spb/actions/chetyrehdnevnyj-tur-novyj-god-v-skazochnom-kenigsberge/",
    "campaign": "tury_spb",
    "discountUpTo": false,
    "price": "24 930 ₽",
    "dates": "31 декабря (чт) в 12:00"
  },
  {
    "title": "Белорусский Новый год",
    "to": "Витебск",
    "days": 3,
    "discount": 10,
    "stops": [
      "Витебск",
      "Полоцк"
    ],
    "href": "https://gorbilet.ru/spb/actions/trehdnevnyj-tur-belorusskij-novyj-god/",
    "campaign": "other_spb",
    "discountUpTo": false,
    "price": "19 430 ₽",
    "dates": "30 декабря (ср) в 07:00"
  },
  {
    "title": "Ярославль и Кострома. В гости к Снегурочке",
    "to": "Кострома",
    "days": 3,
    "discount": 10,
    "stops": [
      "Ярославль",
      "Кострома",
      "Лосиная ферма"
    ],
    "href": "https://gorbilet.ru/spb/actions/trekhdnevnyi-tur-yaroslavl-kostroma-v-gosti-k-snegurochke-so-skidkoi/",
    "campaign": "tury_spb",
    "discountUpTo": false,
    "price": "30 555 ₽",
    "dates": "03 января (вс) в 08:00"
  },
  {
    "title": "Новый год в Москве. В центре событий",
    "to": "Москва",
    "days": 3,
    "discount": 10,
    "stops": [
      "Москва"
    ],
    "href": "https://gorbilet.ru/spb/actions/trehdnevnyj-tur-novyj-god-v-moskve-v-tsentre-sobytij/",
    "campaign": "tury_spb",
    "discountUpTo": false,
    "price": "17 595 ₽",
    "dates": "31 декабря (чт) в 11:00"
  },
  {
    "title": "Новый год в Тверской губернии",
    "to": "Тверь",
    "days": 3,
    "discount": 10,
    "stops": [
      "Тверь",
      "Торжок",
      "Старица"
    ],
    "href": "https://gorbilet.ru/spb/actions/trehdnevnyj-tur-novyj-god-v-tverskoj-gubernii/",
    "campaign": "tury_spb",
    "discountUpTo": false,
    "price": "23 364 ₽",
    "dates": "31 декабря (чт) в 07:00"
  },
  {
    "title": "Вологодский Новый год",
    "to": "Вологда",
    "days": 4,
    "discount": 10,
    "stops": [
      "Тихвин",
      "Вологда",
      "Череповец"
    ],
    "href": "https://gorbilet.ru/spb/actions/chetyrehdnevnyj-tur-vologodskij-novyj-god/",
    "campaign": "tury_spb",
    "discountUpTo": false,
    "price": "26 890 ₽",
    "dates": "30 декабря (ср) в 07:00"
  }
];

export const tourHref = (t: Tour) => withUtm(t.href, "spb", t.campaign);

export function daysWord(n: number) {
  return n === 1 ? "день" : n < 5 ? "дня" : "дней";
}
