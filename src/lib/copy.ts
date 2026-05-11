export type Lang = "hr" | "en";

export const SLIDES = [
  {
    src: "https://cdn.website.dish.co/media/d8/f6/825464.jpg",
    altHr: "Pizzeria Destino — enterijer i atmosfera",
    altEn: "Pizzeria Destino — interior and atmosphere",
  },
  {
    src: "https://cdn.website.dish.co/media/45/93/825465.jpg",
    altHr: "Detalj iz restorana",
    altEn: "Restaurant detail",
  },
  {
    src: "https://cdn.website.dish.co/media/2e/49/825466.jpg",
    altHr: "Ambijent za večeru",
    altEn: "Evening dining ambience",
  },
  {
    src: "https://cdn.website.dish.co/media/a4/15/825467.jpg",
    altHr: "Destino — vizual restorana",
    altEn: "Destino — restaurant visual",
  },
  {
    src: "https://cdn.website.dish.co/media/32/47/4489479/Pizzeria-Destino-206968053-2998373213754810-7778429757735238904-n-jpg.jpg",
    altHr: "Pizzeria Destino",
    altEn: "Pizzeria Destino",
  },
] as const;

export const MENU_HIGHLIGHTS = [
  {
    image: "https://cdn.website.dish.co/media/45/fd/4489683/DESTINO-LAZANJE-jpg.jpg",
    titleHr: "Lazanje DESTINO",
    titleEn: "Destino lasagne",
    descHr: "Ukusni topli obrok za svačije nepce!",
    descEn: "A hearty hot dish for every palate.",
  },
  {
    image: "https://cdn.website.dish.co/media/2b/b4/4489709/DESTINO-VERDURA-jpg.jpg",
    titleHr: "Genovese Verdura",
    titleEn: "Genovese Verdura",
    descHr:
      "Pelati, pesto genovese, mozzarella, sušena rajčica, rukola, mini rajčice, maslina, origano.",
    descEn:
      "Pelati, Genovese pesto, mozzarella, sun-dried tomato, rocket, cherry tomatoes, olives, oregano.",
  },
  {
    image: "https://cdn.website.dish.co/media/3c/d9/2152846/Pizzeria-Destino-dest.jpg",
    titleHr: "PIZZERIA DESTINO na Woltu",
    titleEn: "PIZZERIA DESTINO on Wolt",
    descHr:
      "Vaš omiljeni obrok stiže na kućnu adresu uz Wolt. Dostava je sigurna uz opciju beskontaktne dostave — dostavljač ostavlja hranu ispred vrata.",
    descEn:
      "Your favourite meal comes home with Wolt. Delivery stays safe with contactless drop-off at your door.",
  },
] as const;

export const EXTERNAL = {
  menuPdf: "https://cdn.website.dish.co/media/c4/9b/9029264/Menu-1.pdf",
  eatbu: "https://pizzeria-destino.eatbu.com/?lang=en",
  wolt: "https://wolt.com/en/hrv/rijeka/restaurant/pizzeria-destino",
  phoneDisplay: "+385 51 459 909",
  phoneTel: "+38551459909",
  email: "destino.pizza@yahoo.com",
  addressLine: "Martina Kontuša 47",
  cityHr: "51000 Rijeka, Hrvatska",
  cityEn: "51000 Rijeka, Croatia",
  geo: { lat: 45.3213653, lng: 14.4743909 },
} as const;

export const copy = {
  hr: {
    metaTitle: "Pizzeria Destino — Rijeka",
    metaDescription:
      "Gladni ste ukusne hrane, ugodnog ambijenta ili druženja uz širok izbor vina i piva? Pizza Place Destino je pravo mjesto za vas.",
    tagline: "Rijeka · pizza · pasta · pašta",
    heroTitle: "Pizzeria Destino",
    heroLead:
      "Gladni ste ukusne hrane, ugodnog ambijenta ili druženja uz širok izbor vina i piva? Pizza Place Destino je pravo mjesto za vas. Uz ljubaznu poslugu, prijateljsko okruženje i laganu muziku možete uživati u najboljoj pizzi i pašti u gradu.",
    nav: {
      story: "Priča",
      menu: "Jelovnik",
      hours: "Radno vrijeme",
      services: "Usluge",
      visit: "Posjet",
      contact: "Kontakt",
    },
    sectionStory: "O nama",
    sectionMenu: "Iz jelovnika",
    sectionMenuSub: "Potpuni PDF jelovnik s izvorne stranice.",
    openMenuPdf: "Otvori PDF jelovnik",
    onWolt: "Naruči na Woltu",
    sectionHours: "Radno vrijeme",
    hoursNote: "Svaki dan isto — bez iznimke.",
    days: [
      "Ponedjeljak",
      "Utorak",
      "Srijeda",
      "Četvrtak",
      "Petak",
      "Subota",
      "Nedjelja",
    ],
    dayHours: "07:00 – 23:30",
    sectionServices: "Naše usluge",
    services: [
      "Dostava",
      "Vanjsko sjedenje",
      "Samostalno parkiranje",
      "Hrana za van",
      "Besplatan Wi‑Fi",
    ],
    sectionMap: "Karta",
    mapCaption: "Martina Kontuša 47 — Rijeka",
    openInMaps: "Otvori u kartama",
    sectionContact: "Kontakt",
    contactIntro: "Javite se telefonom ili e‑poštom.",
    emailUs: "E‑pošta",
    callUs: "Telefon",
    reservationNote:
      "Na izvornoj stranici dostupna je rezervacija / kontakt forma — koristite službeni Eatbu link u podnožju.",
    footerEatbu: "Službena stranica (Eatbu)",
    footerNote:
      "Ova jednostrana prezentacija sastavljena je iz javno dostupnih podataka s pizzeria-destino.eatbu.com.",
    langHr: "Hrvatski",
    langEn: "English",
  },
  en: {
    metaTitle: "Pizzeria Destino — Rijeka",
    metaDescription:
      "Hungry for great food, a relaxed room, wine and beer with friends? Pizza Place Destino is the right spot in Rijeka.",
    tagline: "Rijeka · pizza · pasta · pancakes",
    heroTitle: "Pizzeria Destino",
    heroLead:
      "Hungry for delicious food, a pleasant atmosphere, or good company with a wide choice of wine and beer? Pizza Place Destino is the place. With friendly service, easy company, and light music, settle in for some of the best pizza and pancakes in town.",
    nav: {
      story: "Story",
      menu: "Menu",
      hours: "Hours",
      services: "Services",
      visit: "Visit",
      contact: "Contact",
    },
    sectionStory: "About",
    sectionMenu: "From the menu",
    sectionMenuSub: "Full PDF menu from the original site.",
    openMenuPdf: "Open PDF menu",
    onWolt: "Order on Wolt",
    sectionHours: "Opening hours",
    hoursNote: "Same hours every day of the week.",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    dayHours: "07:00 – 23:30",
    sectionServices: "Our services",
    services: [
      "Delivery",
      "Outside seating",
      "Self parking",
      "Takeaway",
      "Free Wi‑Fi",
    ],
    sectionMap: "Map",
    mapCaption: "Martina Kontuša 47 — Rijeka",
    openInMaps: "Open in maps",
    sectionContact: "Contact",
    contactIntro: "Reach us by phone or email.",
    emailUs: "Email",
    callUs: "Phone",
    reservationNote:
      "The original Eatbu site includes a reservation / message form — use the official link in the footer.",
    footerEatbu: "Official site (Eatbu)",
    footerNote:
      "This one-pager is built from public information published on pizzeria-destino.eatbu.com.",
    langHr: "Hrvatski",
    langEn: "English",
  },
} as const;
