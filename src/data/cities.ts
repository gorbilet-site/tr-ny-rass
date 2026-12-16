import { withUtm, type Campaign, type GuideCity } from "@/lib/site";

export type Idea = {
  text: string;
  /** Название экскурсии для плашки */
  ticket?: string;
  /** Что ждёт на экскурсии, одной строкой */
  note?: string;
  /** Скидка в процентах, как на странице события */
  discount?: number;
  discountUpTo?: boolean;
  price?: string;
  dates?: string;
} & ({ href: string; campaign: Campaign } | { href?: never; campaign?: never });

type Base = {
  slug: string;
  /** Код города в utm_term. */
  utmCity: GuideCity;
  name: string;
  /** Предложный падеж для заголовков */
  inName: string;
  code: string;
  tagline: string;
  /** Координаты для карты маршрута */
  lon: number;
  lat: number;
};

export type LeadCity = Base & {
  kind: "lead";
  /** Ссылка на лид-магнит. Пока null, ведём на раздел города на Горбилете */
  leadUrl: string | null;
  fallbackUrl: string;
  leadName: string;
  /** utm_content для лид-магнита */
  leadContent: string;
};

export type ListCity = Base & {
  kind: "list";
  intro: string;
  ideas: Idea[];
};

export type City = LeadCity | ListCity;

export const cities: City[] = [
  {
    "kind": "list",
    "slug": "moskva",
    "utmCity": "msk",
    "name": "Москва",
    "inName": "в Москве",
    "code": "МСК",
    "tagline": "Праздничный центр, шоколад и музыка",
    "lon": 37.62,
    "lat": 55.75,
    "intro": "Прогулки по праздничным улицам, шоколадный мастер-класс и вечер с любимой музыкой. Восемь идей для зимних дней в Москве — выбирайте, что добавить в свою поездку.",
    "ideas": [
      {
        "text": "Пройти по праздничному центру с гидом",
        "href": "https://gorbilet.ru/msk/actions/peshehodnaja-ekskursija-novogodnjaja-skazka-v-gorode/",
        "campaign": "peshexcursion_msk",
        "ticket": "Новогодняя экскурсия по Москве",
        "note": "Городские истории, гадание и чай",
        "discount": 20,
        "discountUpTo": false,
        "price": "от 680 ₽",
        "dates": "До 17 января (вс)"
      },
      {
        "text": "Прогуляться по Никольской улице"
      },
      {
        "text": "Сделать шоколад своими руками",
        "href": "https://gorbilet.ru/msk/actions/ekskursija-po-byvshej-fabrike-krasnyj-oktjabr-s-konditerskim-master-klassom-so-skidkoj-40/",
        "campaign": "peshexcursion_msk",
        "ticket": "«Красный Октябрь» с мастер-классом",
        "note": "Экскурсия по бывшей фабрике и шоколадный мастер-класс",
        "discount": 50,
        "discountUpTo": true,
        "price": "от 1 500 ₽",
        "dates": "До 31 января (вс)"
      },
      {
        "text": "Посмотреть на праздничные витрины ГУМа"
      },
      {
        "text": "Услышать музыку «Нотр-Дам-де-Пари»",
        "href": "https://gorbilet.ru/msk/actions/mjuzikl-shou-notr-dam-de-pari-so-skidkoj/",
        "campaign": "spektakl_msk",
        "ticket": "Мюзикл-шоу «Нотр-Дам-де-Пари»",
        "note": "Вечер музыки из знаменитого мюзикла",
        "discount": 20,
        "discountUpTo": false,
        "price": "от 640 ₽",
        "dates": "До 21 февраля (вс)"
      },
      {
        "text": "Сделать фото у Большого театра"
      },
      {
        "text": "Потанцевать под хиты 80–90-х на корабле",
        "href": "https://gorbilet.ru/msk/actions/kontsert-na-teplohode-diskoteka-8090-h-so-skidkoj-30/",
        "campaign": "korabli_msk",
        "ticket": "«Диско хиты 80–90-х на корабле»",
        "note": "Концерт на теплоходе в январские каникулы",
        "discountUpTo": false,
        "price": "от 1 500 ₽",
        "dates": "До 09 января (сб)"
      },
      {
        "text": "Погулять по парку «Зарядье»"
      }
    ]
  },
  {
    "kind": "list",
    "slug": "peterburg",
    "utmCity": "spb",
    "name": "Петербург",
    "inName": "в Петербурге",
    "code": "СПБ",
    "tagline": "Огни города, зимняя Карелия и сказки на сцене",
    "lon": 30.31,
    "lat": 59.94,
    "intro": "Вечерняя экскурсия по украшенному Петербургу, поездка в Карелию, балет и спектакль на льду. Собрали восемь идей, чтобы чередовать зимние прогулки с яркими впечатлениями.",
    "ideas": [
      {
        "text": "Увидеть праздничный Петербург из тёплого автобуса",
        "href": "https://gorbilet.ru/spb/actions/avtobusnaja-ekskursija-novogodnij-vechernij-peterburg-s-elkami-i-jarmarkami-so-skidkoj-47/",
        "campaign": "avtexcursion_spb",
        "ticket": "Автобусная экскурсия «Новогодний Петербург»",
        "note": "Вечерний город в праздничной иллюминации",
        "discount": 59,
        "discountUpTo": true,
        "price": "от 690 ₽",
        "dates": "До 14 января (чт)"
      },
      {
        "text": "Пройти по Невскому проспекту"
      },
      {
        "text": "Съездить в зимнюю Карелию на один день",
        "href": "https://gorbilet.ru/spb/actions/odnodnevnyj-tur-v-kareliju-gornyj-park-ruskeala-i-vodopady-so-skidkoj-38/",
        "campaign": "kareliya_spb",
        "ticket": "«Рускеала» и водопады Ахвенкоски",
        "note": "Мраморный каньон и карельские пейзажи",
        "discount": 41,
        "discountUpTo": true,
        "price": "от 2 240 ₽",
        "dates": "До 31 января (вс)"
      },
      {
        "text": "Погулять по Новой Голландии"
      },
      {
        "text": "Посмотреть сказку «Аладдин» на льду",
        "href": "https://gorbilet.ru/spb/actions/spektakl-na-ldu-aladdin-i-povelitel-ognja/",
        "campaign": "spektakl_spb",
        "ticket": "«Аладдин и Повелитель Огня»",
        "note": "Спектакль на льду с Елизаветой Туктамышевой и Петром Гуменником",
        "discountUpTo": false,
        "price": "от 1 000 ₽",
        "dates": "До 09 января (сб)"
      },
      {
        "text": "Увидеть Дворцовую площадь зимним вечером"
      },
      {
        "text": "Сходить на балет «Щелкунчик»",
        "href": "https://gorbilet.ru/spb/actions/balet-shelkunchik-s-uchastiem-farukha-ruzimatova/",
        "campaign": "spektakl_spb",
        "ticket": "«Щелкунчик» в БКЗ «Октябрьский»",
        "note": "С участием Фаруха Рузиматова и Ивана Зайцева",
        "discountUpTo": false,
        "price": "от 800 ₽",
        "dates": "До 04 января (пн)"
      },
      {
        "text": "Сделать фото на фоне Исаакиевского собора"
      }
    ]
  },
  {
    "kind": "list",
    "slug": "kaliningrad",
    "utmCity": "kaliningrad",
    "name": "Калининград",
    "inName": "в Калининграде",
    "code": "КЛД",
    "tagline": "Готика, марципан и балтийский янтарь",
    "intro": "Самый западный город России встречает Новый год ярмаркой на острове Канта и органом в Кафедральном соборе. Собрали восемь идей, чтобы за каникулы увидеть и старый Кёнигсберг, и балтийское побережье.",
    "lon": 20.51,
    "lat": 54.71,
    "ideas": [
      {
        "text": "Побывать на новогодней ярмарке на острове Канта"
      },
      {
        "text": "Купить настоящий кёнигсбергский марципан после обзорной экскурсии",
        "href": "https://gorbilet.ru/kaliningrad/actions/ekskursija-po-kaliningradu-na-dvuhetazhnom-avtobuse-so-skidkoj-20/",
        "campaign": "kaliningrad",
        "ticket": "Обзорная экскурсия на двухэтажном автобусе",
        "note": "Главные места города и дегустация марципана",
        "discount": 20,
        "discountUpTo": false,
        "price": "800 ₽",
        "dates": "До 31 марта (ср)"
      },
      {
        "text": "Попробовать строганину из пеламиды"
      },
      {
        "text": "Прогуляться по Амалиенау",
        "href": "https://gorbilet.ru/kaliningrad/actions/ekskursija-peshkom-po-amalienau/",
        "campaign": "kaliningrad",
        "ticket": "Пешеходная экскурсия по Амалиенау",
        "note": "Немецкие виллы, тихие улицы и поиск хомлина Антошки",
        "discount": 20,
        "discountUpTo": true,
        "price": "от 800 ₽",
        "dates": "До 28 февраля (вс)"
      },
      {
        "text": "Увидеть Кафедральный собор и послушать орган"
      },
      {
        "text": "Продегустировать пенное в пивоварне",
        "href": "https://gorbilet.ru/kaliningrad/actions/avtobusnaja-ekskursija-vechernij-kaliningrad-s-degustatsiej/",
        "campaign": "kaliningrad",
        "ticket": "Вечерний Калининград с дегустацией",
        "note": "Огни города, марципан и пенное на заводе «Понарт»",
        "discount": 20,
        "discountUpTo": false,
        "price": "960 ₽",
        "dates": "До 27 марта (сб)"
      },
      {
        "text": "Оставить время для Куршской косы"
      },
      {
        "text": "Увидеть, как из самородка янтаря получается украшение",
        "href": "https://gorbilet.ru/kaliningrad/actions/avtobusnaja-ekskursija-v-jantarnyj-i-svetlogorsk-s-posescheniem-proizvodstva-jantarja/",
        "campaign": "kaliningrad",
        "ticket": "Поездка в Янтарный и Светлогорск",
        "note": "Производство янтаря, Приморский карьер и парк Беккера",
        "discount": 20,
        "discountUpTo": false,
        "price": "1 520 ₽",
        "dates": "До 31 марта (ср)"
      }
    ]
  },
  {
    "kind": "list",
    "slug": "kazan",
    "utmCity": "kazan",
    "name": "Казань",
    "inName": "в Казани",
    "code": "КЗН",
    "tagline": "Кремль, чак-чак и вечерняя панорама",
    "intro": "Город, где мечеть Кул-Шариф и православные соборы стоят рядом, а к чаю подают чак-чак. Восемь идей для зимней Казани, от катка на Чёрном озере до эчпочмака, приготовленного своими руками.",
    "lon": 49.11,
    "lat": 55.79,
    "ideas": [
      {
        "text": "Сделать фото на фоне мечети Кул-Шариф"
      },
      {
        "text": "Попасть в «Дворец впечатлений»",
        "href": "https://gorbilet.ru/kazan/actions/art-muzej-dvorets-vpechatlenij-so-skidkoj-30/",
        "campaign": "kazan",
        "ticket": "Арт-музей «Дворец впечатлений»",
        "note": "Три этажа иллюзий от зеркальных миров до волшебного леса",
        "discount": 30,
        "discountUpTo": false,
        "price": "1 260 ₽",
        "dates": "До 31 декабря (чт)"
      },
      {
        "text": "Прокатиться на коньках на Чёрном озере"
      },
      {
        "text": "Попробовать настоящий баурсак",
        "href": "https://gorbilet.ru/kazan/actions/avtobusno-peshehodnaja-ekskursija-den-kazani-so-skidkoj-do-37/",
        "campaign": "kazan",
        "ticket": "Экскурсия «День Казани»",
        "note": "Главные маршруты города и дегустация татарской кухни",
        "discount": 20,
        "discountUpTo": false,
        "price": "1 900 ₽",
        "dates": "До 31 января (вс)"
      },
      {
        "text": "Сходить в Музей чак-чака"
      },
      {
        "text": "Увидеть вечернюю панораму с колеса обозрения",
        "href": "https://gorbilet.ru/kazan/actions/avtobusno-peshehodnaja-ekskursija-nochnaja-kazan-s-kataniem-na-kolese-obozrenija/",
        "campaign": "kazan",
        "ticket": "«Ночная Казань» с колесом обозрения",
        "note": "Город в огнях с высоты и старинные татарские легенды",
        "discount": 17,
        "discountUpTo": false,
        "price": "1 900 ₽",
        "dates": "До 31 марта (ср)"
      },
      {
        "text": "Увидеть Храм всех религий"
      },
      {
        "text": "Приготовить эчпочмак",
        "href": "https://gorbilet.ru/kazan/actions/gastronomicheskaja-ekskursija-po-kazani-so-vkusom-so-skidkoj-20/",
        "campaign": "kazan",
        "ticket": "Гастрономическая экскурсия «Казань со вкусом»",
        "note": "Музей чая, Старо-Татарская слобода и мастер-класс по эчпочмакам",
        "discount": 20,
        "discountUpTo": false,
        "price": "4 300 ₽",
        "dates": "До 31 марта (ср)"
      }
    ]
  },
  {
    "kind": "list",
    "slug": "nizhnij-novgorod",
    "utmCity": "nn",
    "name": "Нижний Новгород",
    "inName": "в Нижнем Новгороде",
    "code": "НН",
    "tagline": "Кремль в огнях, ёлочные игрушки и Волга",
    "intro": "Город на слиянии Оки и Волги. Зимой кремль сияет праздничной иллюминацией, по Большой Покровской гуляют до позднего вечера, а за городом ждут сказочные олени. Восемь идей для январской поездки.",
    "lon": 44,
    "lat": 56.33,
    "ideas": [
      {
        "text": "Увидеть Нижегородский кремль в праздничной иллюминации",
        "href": "https://gorbilet.ru/nn/actions/peshehodnaja-ekskursija-legendy-i-predanija-nizhegorodskogo-kremlja/",
        "campaign": "nn",
        "ticket": "Экскурсия «Легенды и предания Нижегородского кремля»",
        "note": "Прогулка по крепости с историями, которые знают только местные",
        "discount": 78,
        "discountUpTo": false,
        "price": "450 ₽",
        "dates": "До 31 декабря (чт)"
      },
      {
        "text": "Погулять по Большой Покровской"
      },
      {
        "text": "Прокатиться на коньках в парке «Швейцария»"
      },
      {
        "text": "Съездить в гости к сказочным оленям",
        "href": "https://gorbilet.ru/nn/actions/ekskursija-v-kopore-i-nikola-kljuch-v-gosti-k-skazochnym-olenjam/",
        "campaign": "nn",
        "ticket": "Поездка в Копорье и Никола Ключ",
        "note": "Олени, избушка Бабы Яги и родник святого Николая",
        "discount": 15,
        "discountUpTo": false,
        "price": "2 295 ₽",
        "dates": "До 09 января (сб)"
      },
      {
        "text": "Попробовать настоящую волжскую уху"
      },
      {
        "text": "Заглянуть на фабрику ёлочных игрушек «Ариель»",
        "href": "https://gorbilet.ru/nn/actions/ekskursija-na-fabriku-elochnyh-igrushek-ariel-s-master-klassom/",
        "campaign": "nn",
        "ticket": "Фабрика ёлочных игрушек «Ариель»",
        "note": "Стеклодувный цех, музей игрушки и мастер-класс по росписи",
        "discount": 15,
        "discountUpTo": false,
        "price": "2 550 ₽",
        "dates": "До 06 января (ср)"
      },
      {
        "text": "Прогуляться по Рождественской улице"
      },
      {
        "text": "Посетить усадьбу Рукавишниковых",
        "href": "https://gorbilet.ru/nn/actions/ekskursija-po-nizhnemu-novgorodu-s-posescheniem-usadby-rukavishnikovyh-i-obedom/",
        "campaign": "nn",
        "ticket": "Обзорная экскурсия с усадьбой Рукавишниковых",
        "note": "Главные места города, усадьба и обед",
        "discount": 15,
        "discountUpTo": false,
        "price": "2 975 ₽",
        "dates": "До 31 января (вс)"
      }
    ]
  }
];

export const listCities = cities.filter((c): c is ListCity => c.kind === "list");

export function getCity(slug: string) {
  return cities.find((c) => c.slug === slug);
}

/** Куда ведёт клик по городу с лид-магнитом */
export function leadHref(c: LeadCity) {
  return withUtm(c.leadUrl ?? c.fallbackUrl, c.utmCity, "lead", c.leadUrl ? c.leadContent : undefined);
}

export function ideaHref(c: ListCity, idea: Idea) {
  return idea.href ? withUtm(idea.href, c.utmCity, idea.campaign) : undefined;
}

/** «−20%» */
export function discountLabel(idea: Idea) {
  return idea.discount ? `${idea.discountUpTo ? "до " : "−"}${idea.discount}%` : null;
}
