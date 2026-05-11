"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { copy, EXTERNAL, MENU_HIGHLIGHTS } from "@/lib/copy";
import { HeroSlideshow } from "./HeroSlideshow";

const navIds = ["story", "menu", "hours", "services", "visit", "contact"] as const;

export function HomePage() {
  const { lang, setLang } = useLanguage();
  const t = copy[lang];

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${EXTERNAL.addressLine}, ${lang === "hr" ? EXTERNAL.cityHr : EXTERNAL.cityEn}`,
  )}`;

  return (
    <div className="min-h-screen">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-pinemuted/15 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#" className="group shrink-0">
            <span className="font-display text-xl tracking-tight text-brick transition group-hover:text-brickdeep sm:text-2xl">
              Destino
            </span>
            <span className="mt-0.5 block font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-pinemuted">
              Rijeka
            </span>
          </a>

          <nav className="hidden flex-wrap items-center justify-end gap-x-5 gap-y-1 text-sm font-medium text-pinemuted md:flex">
            {navIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="transition hover:text-brick"
              >
                {t.nav[id]}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <div
              className="flex rounded-full border border-pinemuted/20 bg-sand/40 p-0.5 text-xs font-semibold"
              role="group"
              aria-label={lang === "hr" ? "Jezik" : "Language"}
            >
              <button
                type="button"
                onClick={() => setLang("hr")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "hr" ? "bg-pine text-paper shadow-sm" : "text-pinemuted hover:text-pine"
                }`}
              >
                HR
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition ${
                  lang === "en" ? "bg-pine text-paper shadow-sm" : "text-pinemuted hover:text-pine"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
        <nav
          className="flex gap-4 overflow-x-auto border-t border-pinemuted/10 px-4 py-2 text-xs font-medium text-pinemuted md:hidden"
          aria-label={lang === "hr" ? "Brza navigacija" : "Quick navigation"}
        >
          {navIds.map((id) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap hover:text-brick">
              {t.nav[id]}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="border-b border-pinemuted/10 pt-28 md:pt-24 lg:min-h-screen lg:pt-16">
          <div className="mx-auto grid max-w-6xl lg:grid-cols-12 lg:gap-0">
            <div className="flex flex-col justify-center px-4 py-10 sm:px-6 lg:col-span-5 lg:py-16 lg:pr-8">
              <p className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.4em] text-brick">
                {t.tagline}
              </p>
              <h1 className="font-display text-4xl leading-[1.05] text-pine sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
                {t.heroTitle}
              </h1>
              <div className="my-8 h-px w-16 bg-gradient-to-r from-brick to-transparent" />
              <p className="max-w-md text-pretty text-base leading-relaxed text-pinemuted sm:text-lg">
                {t.heroLead}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center bg-brick px-5 py-3 text-sm font-semibold tracking-wide text-paper shadow-md transition hover:bg-brickdeep"
                >
                  {t.nav.menu}
                </a>
                <a
                  href={EXTERNAL.menuPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-pinemuted/30 bg-transparent px-5 py-3 text-sm font-semibold text-pine transition hover:border-brick hover:text-brick"
                >
                  {t.openMenuPdf}
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <HeroSlideshow lang={lang} />
            </div>
          </div>
        </section>

        <section id="story" className="scroll-mt-28 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-4">
                <h2 className="font-display text-3xl text-pine sm:text-4xl">{t.sectionStory}</h2>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-pinemuted">
                  {lang === "hr"
                    ? "Kvarner, more u zraku, topla svjetla unutra."
                    : "Kvarner coast — sea air outside, warm light inside."}
                </p>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <p className="text-pretty text-lg leading-relaxed text-pine/90">{t.heroLead}</p>
                <p className="mt-6 border-l-2 border-ember/60 pl-6 text-base italic leading-relaxed text-pinemuted">
                  {lang === "hr"
                    ? "Podaci preuzeti s javne Eatbu stranice vlasnika."
                    : "Facts sourced from the owners’ public Eatbu page."}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-28 border-y border-pinemuted/10 bg-sand/30 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-3xl text-pine sm:text-4xl">{t.sectionMenu}</h2>
                <p className="mt-2 max-w-xl text-pinemuted">{t.sectionMenuSub}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={EXTERNAL.menuPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex bg-pine px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-pinemuted"
                >
                  {t.openMenuPdf}
                </a>
                <a
                  href={EXTERNAL.wolt}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex border border-pine/20 bg-paper px-4 py-2.5 text-sm font-semibold text-pine transition hover:border-brick"
                >
                  {t.onWolt}
                </a>
              </div>
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              {MENU_HIGHLIGHTS.map((item) => (
                <article
                  key={item.titleEn}
                  className="group flex flex-col border border-pinemuted/10 bg-paper/80 shadow-sm transition hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={lang === "hr" ? item.titleHr : item.titleEn}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl text-brick">
                      {lang === "hr" ? item.titleHr : item.titleEn}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-pinemuted">
                      {lang === "hr" ? item.descHr : item.descEn}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="hours" className="scroll-mt-28 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl text-pine sm:text-4xl">{t.sectionHours}</h2>
            <p className="mt-2 text-pinemuted">{t.hoursNote}</p>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {t.days.map((day) => (
                <li
                  key={day}
                  className="flex items-center justify-between border-b border-pinemuted/15 py-3 text-sm"
                >
                  <span className="font-medium text-pine">{day}</span>
                  <span className="tabular-nums text-pinemuted">{t.dayHours}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="scroll-mt-28 bg-pine px-4 py-20 text-sand sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl text-sand sm:text-4xl">{t.sectionServices}</h2>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.services.map((service) => (
                <li
                  key={service}
                  className="border border-sand/15 bg-pinemuted/30 px-5 py-4 text-sm font-medium tracking-wide"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="visit" className="scroll-mt-28 px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-3xl text-pine sm:text-4xl">{t.sectionMap}</h2>
            <p className="mt-2 text-pinemuted">{t.mapCaption}</p>
            <div className="mt-10 overflow-hidden border border-pinemuted/15 shadow-lg">
              <iframe
                title={lang === "hr" ? "Zemljovid lokacije" : "Location map"}
                className="h-[min(420px,55vw)] w-full grayscale contrast-[1.05] sm:h-[380px]"
                loading="lazy"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=14.469%2C45.3188%2C14.4795%2C45.3238&layer=mapnik&marker=${EXTERNAL.geo.lat}%2C${EXTERNAL.geo.lng}`}
              />
            </div>
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-sm font-semibold text-brick underline-offset-4 hover:underline"
            >
              {t.openInMaps}
            </a>
          </div>
        </section>

        <section id="contact" className="scroll-mt-28 border-t border-pinemuted/10 bg-sand/25 px-4 py-20 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl text-pine sm:text-4xl">{t.sectionContact}</h2>
              <p className="mt-3 text-pinemuted">{t.contactIntro}</p>
              <p className="mt-8 text-sm leading-relaxed text-pinemuted">{t.reservationNote}</p>
            </div>
            <div className="space-y-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brick">{t.callUs}</p>
                <a
                  href={`tel:${EXTERNAL.phoneTel}`}
                  className="mt-2 block font-display text-2xl text-pine hover:text-brick"
                >
                  {EXTERNAL.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brick">{t.emailUs}</p>
                <a
                  href={`mailto:${EXTERNAL.email}`}
                  className="mt-2 block break-all text-lg font-medium text-pine hover:text-brick"
                >
                  {EXTERNAL.email}
                </a>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-brick">
                  {lang === "hr" ? "Adresa" : "Address"}
                </p>
                <p className="mt-2 text-lg text-pine">
                  {EXTERNAL.addressLine}
                  <br />
                  {lang === "hr" ? EXTERNAL.cityHr : EXTERNAL.cityEn}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-pinemuted/15 bg-pine px-4 py-12 text-sand/80 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed">{t.footerNote}</p>
          <div className="flex flex-col gap-3 sm:items-end">
            <a
              href={EXTERNAL.eatbu}
              className="text-sm font-semibold text-ember hover:text-sand"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.footerEatbu} →
            </a>
            <p className="font-display text-lg text-sand">Pizzeria Destino</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
