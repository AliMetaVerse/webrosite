import type { Messages } from "./en";

export const fi: Messages = {
  meta: {
    title: "Webropol — Kysely- ja raportointialusta edistyneellä tekoälyllä",
    description:
      "Monipuolisin kysely- ja raportointialusta edistyneillä tekoälyominaisuuksilla. Turvallinen, GDPR-yhteensopiva ja saavutettava. Yksi alusta, rajattomat mahdollisuudet.",
  },
  nav: {
    links: [
      { label: "Alusta", href: "#platform" },
      { label: "Ratkaisut", href: "#solutions" },
      { label: "Miksi Webropol", href: "#why" },
      { label: "Asiakkaat", href: "#customers" },
      { label: "Yhteystiedot", href: "#contact" },
    ],
    home: "Webropolin etusivu",
    login: "Kirjaudu",
    demo: "Varaa esittely",
    designTheme: "Ulkoasuteema",
    openMenu: "Avaa valikko",
    closeMenu: "Sulje valikko",
    language: "Kieli",
  },
  theme: {
    toggle: "Vaihda yö- ja päiväpuolen välillä",
    night: "Yöpuoli",
    day: "Päiväpuoli",
  },
  widget: {
    title: "Anna meille palautetta",
    close: "Sulje kysely",
  },
  hero: {
    core: "Kysely & raportointi",
    modules: "Alustan moduulit",
    // Hero orbit: what the core, the CX / EX bands and each module do.
    // `modules` follows the MODULES order in components/orbit.tsx.
    orbit: {
      hint: "Valitse moduuli tai CX- ja EX-kaari nähdäksesi, mitä se tekee.",
      bandCx: "CX-moduulit",
      bandEx: "EX-moduulit",
      all: "Kaikki",
      previous: "Edellinen moduuli",
      next: "Seuraava moduuli",
      groups: {
        cx: "Asiakaskokemus",
        ex: "Työntekijäkokemus",
        both: "Asiakas- ja työntekijäkokemus",
      },
      core: {
        tag: "Alustan ydin",
        body: "Kerää, analysoi ja jaa tietoa yhdessä paikassa. Aloita ytimestä ja lisää moduuleja tarpeidesi kasvaessa.",
      },
      cx: {
        tag: "Kuuntele jokaisessa kohtaamisessa",
        body: "Kerää palautetta digitaalisissa ja fyysisissä kohtaamispisteissä, mittaa uskollisuutta (NPS), vaivattomuutta (CES) ja tyytyväisyyttä (CSAT) ja toimi asiakkaiden kertoman pohjalta.",
      },
      ex: {
        tag: "Tiedä, mikä henkilöstöllesi on tärkeää",
        body: "Rekrytoinnista ja perehdytyksestä pulssi-, eNPS- ja lähtökyselyihin: löydä tyytyväisyyden tekijät, sovi toimenpiteistä tiimien kanssa ja seuraa sitoutumisen kehitystä.",
      },
      modules: [
        {
          tag: "Palaute jokaisen puhelun jälkeen",
          body: "Android-sovellus lähettää kyselylinkin tekstiviestillä heti asiakaspuhelun päätyttyä — ilman integraatioprojektia.",
        },
        {
          tag: "Välitön palaute paikan päällä",
          body: "Webropol Online Touch Tablet: kosketusnäyttöteline auloihin, palvelupisteisiin ja myymälöihin. Palaute kerätään heti kohtaamisen jälkeen ja raportoidaan reaaliajassa toimipisteittäin.",
        },
        {
          tag: "Arjen palaute sovelluksella",
          body: "Mobiilisovellus jatkuvaan päivittäiseen tai viikoittaiseen palautteeseen, reklamaatioihin ja nopeisiin ilmoituksiin — toimistolla tai liikkeellä.",
        },
        {
          tag: "Avoimet vastaukset ymmärrettävästi",
          body: "Automaattinen sentimenttianalyysi, aiheet, tunteet ja sanapilvet avoimille vastauksille sekä erikielisten vastausten kääntäminen yhdelle kielelle.",
        },
        {
          tag: "Ammattilaistason tilastot ja ennusteet",
          body: "Tilastolliset testit sekä korrelaatio-, faktori-, klusteri- ja regressioanalyysit. Insight-työkalulla simuloit ja ennustat tuloksia ilman tilastotieteen osaamista.",
        },
        {
          tag: "Tieto oikealle tasolle",
          body: "Mallinna organisaatiosi rakenne, niin kyselyt ja suodatetut raportit tavoittavat juuri oikeat yksiköt ja tiimit — myös henkilöstön vaihtuessa.",
        },
        {
          tag: "Reaaliaikaiset koontinäytöt",
          body: "Kokoa eri lähteiden avainluvut reaaliaikaisiin verkkonäkymiin ja jaa ne tiimeille, yksiköille tai yksittäisille henkilöille yhdellä klikkauksella.",
        },
        {
          tag: "Yhteys järjestelmiisi",
          body: "REST-rajapinta yhdistää Webropolin CRM-, HR- ja ERP-järjestelmiisi: kyselyt käynnistyvät automaattisesti ja tieto liikkuu molempiin suuntiin. Tukee kertakirjautumista.",
        },
        {
          tag: "Kutsuista oivalluksiin",
          body: "Kutsut, ilmoittautumiset, jonotuslistat, maksut, sisäänkirjaus mobiilisovelluksella ja palautteen keruu — lähi-, etä- ja hybriditapahtumiin.",
        },
        {
          tag: "Lomakkeet oikealle käsittelijälle",
          body: "Saapuvat lomakkeet ohjautuvat automaattisesti oikealle käsittelijälle. Ilmoitukset, kommentit, lisätietopyynnöt ja reaaliaikainen seuranta samassa paikassa.",
        },
        {
          tag: "Turvallinen ilmoituskanava",
          body: "Suojattu ja molempiin suuntiin anonyymi kanava väärinkäytösten ilmoittamiseen. Valmiit lomakkeet ja käsittelyvaiheet EU-sääntelyn mukaisesti.",
        },
        {
          tag: "Pisteytetyt testit ja osaamiskartoitus",
          body: "Luo pisteytettyjä testejä ja visoja, jotka tarkistetaan automaattisesti ja näyttävät tulokset heti. Kartoita osaaminen ja suunnittele koulutukset.",
        },
        {
          tag: "Palaute joka suunnasta",
          body: "Yhdistä itsearviointi kollegoiden, alaisten ja esihenkilöiden palautteeseen HR-asiantuntijoiden laatimilla kysymyksillä ja raporteilla.",
        },
      ],
    },
    badge: "Nyt edistyneellä tekoälyllä",
    title1: "Jokainen vastaus,",
    title2: "päätös.",
    editorialSub:
      "Kysely- ja raportointialusta, joka muuttaa palautteen toiminnaksi — tiimeille, jotka ottavat kokemuksen tosissaan.",
    cinematicSub: "Kysely- ja raportointialusta, joka muuttaa palautteen toiminnaksi.",
    swissKicker: "01 — Kysely- ja raportointialusta",
    swissSub:
      "Kysely- ja raportointialusta, joka muuttaa palautteen toiminnaksi — luotettu kumppani organisaatioille Pohjoismaissa, Britanniassa ja Euroopassa yli kahden vuosikymmenen ajan.",
    demo: "Varaa esittely",
    explore: "Tutustu alustaan",
    stats: [
      { value: "10M+", label: "Vastausta vuodessa" },
      { value: "40k+", label: "Aktiivista käyttäjää" },
      { value: "20+", label: "Vuotta luottamusta" },
    ],
    responseRate: "Vastausprosentti",
    imgAlt: "Webropolin kysely- ja raportointialusta",
  },
  trust: {
    tagline: "Luotettu kumppani organisaatioille Pohjoismaissa, Britanniassa ja Euroopassa",
    stats: [
      { value: "25+", label: "vuoden asiantuntemus" },
      { value: "50 000+", label: "aktiivista käyttäjää" },
      { value: "10M+", label: "toimitettua kyselyä" },
      { value: "4 maata", label: "paikallisella tuella" },
    ],
  },
  why: {
    eyebrow: "Miksi valita Webropol",
    title: "Yksi alusta, rajattomat mahdollisuudet",
    intro:
      "Kaikki mitä tarvitset kuunteluun, ymmärtämiseen ja toimintaan — yksittäisestä kyselystä koko organisaation kokemusjohtamiseen.",
    features: [
      {
        title: "Edistyneet tekoälyominaisuudet",
        body: "Luo kyselyitä, tiivistä avoin palaute ja nosta oivallukset esiin automaattisesti — anna tekoälyn tehdä raskas työ.",
      },
      {
        title: "Turvallinen ja GDPR-yhteensopiva",
        body: "Tietosi pysyvät suojattuina ja yksityisinä yritystason tietoturvalla ja täydellä GDPR-vaatimustenmukaisuudella.",
      },
      {
        title: "Saavutettava alusta alkaen",
        body: "Kyselyt ja raportit täyttävät WCAG 2.1 AA -standardin, jotta kaikki voivat osallistua esteettömästi.",
      },
      {
        title: "Avaimet käteen -tutkimusprojektit",
        body: "Anna projekti asiantuntijoillemme tai toteuta se itse — aina ystävällisen paikallisen tuen turvin.",
      },
      {
        title: "Edullinen hinnoittelu",
        body: "Saat huippuominaisuudet kohtuuhintaan tinkimättä laadusta tai skaalautuvuudesta.",
      },
    ],
    impactTitle: "Tehty vaikuttamaan",
    impactBody:
      "Erinomainen asiakaskokemus alkaa tyytyväisistä työntekijöistä. Webropol auttaa kehittämään molempia.",
  },
  solutions: {
    eyebrow: "Ratkaisut",
    title: "Yksittäisestä kyselystä kokonaisvaltaiseen kokemusjohtamiseen",
    intro:
      "Aloita tarvitsemillasi moduuleilla ja laajenna kattaviin EX- ja CX-ohjelmiin — kaikki samalla alustalla.",
    items: [
      {
        tag: "Työntekijäkokemus",
        title: "Sitouta ja kehitä ihmisiäsi",
        body: "Toteuta pulssikyselyitä, 360°-arviointeja ja työsuhteen elinkaaren palautteita tiimiesi ymmärtämiseksi ja kasvattamiseksi.",
        points: ["Sitoutuminen ja eNPS", "360°-arvioinnit", "Perehdytys ja exit"],
      },
      {
        tag: "Asiakaskokemus",
        title: "Muuta palaute lojaaliudeksi",
        body: "Kerää asiakkaiden ääni jokaisesta kontaktipisteestä ja toimi sen pohjalta NPS-, CSAT- ja polkuanalytiikan avulla.",
        points: ["NPS- ja CSAT-seuranta", "Asiakaspolun palaute", "Palautesilmukan sulkeminen"],
      },
    ],
    learnMore: "Lue lisää",
    modules: [
      {
        title: "Kyselyeditori",
        body: "Rakenna kauniita, saavutettavia kyselyitä minuuteissa tekoälyavusteisella kysymysten luonnilla.",
      },
      {
        title: "Raportointi ja analytiikka",
        body: "Reaaliaikaiset kojelaudat ja automaattiset raportit, jotka päivittyvät vastausten saapuessa.",
      },
      {
        title: "Reaaliaikainen pulssi",
        body: "Jatkuva kuuntelu ajastetuilla pulsseilla ja välittömällä trendien tunnistuksella.",
      },
    ],
  },
  mission: {
    eyebrow: "Missiomme",
    headline:
      "Olemme enemmän kuin kysely- ja raportointialusta — olemme kumppanisi sellaisten asiakas- ja työntekijäkokemusten luomisessa, joilla on todella merkitystä.",
    body: "Autamme keräämään dataa ja muuttamaan sen toimiviksi oivalluksiksi, joiden avulla kehität sekä työntekijöidesi että asiakkaidesi kokemuksia.",
  },
  customers: {
    eyebrow: "Asiakkaat",
    title: "Tiimien suosikki, jotka asettavat kokemuksen etusijalle",
    testimonials: [
      {
        quote:
          "Webropol antaa meille yhden paikan kuunnella sekä työntekijöitä että asiakkaita. Tekoälyn tiivistelmät säästävät tiimiltämme päiviä manuaalista analyysiä joka neljännes.",
        name: "Anna Korhonen",
        role: "HR-johtaja, pohjoismainen vähittäiskauppaketju",
        initials: "AK",
      },
      {
        quote:
          "Käyttöönotto oli vaivatonta ja paikallinen tuki erinomaista. Käynnistimme ensimmäisen NPS-ohjelmamme neljällä markkina-alueella alle kahdessa viikossa.",
        name: "James Whitfield",
        role: "CX-johtaja, brittiläinen palveluyritys",
        initials: "JW",
      },
      {
        quote:
          "Saavutettavuus oli julkisen sektorin työssämme ehdoton vaatimus. Webropol täytti WCAG 2.1 AA -vaatimukset heti sellaisenaan — kiertoteitä ei tarvittu.",
        name: "Sofia Lindqvist",
        role: "Tutkimusjohtaja, ruotsalainen kunta",
        initials: "SL",
      },
    ],
  },
  locations: {
    eyebrow: "Paikallinen läsnäolo",
    title: "Missä tahansa oletkin, olemme lähellä",
    intro:
      "Neljä aluetoimistoa tarjoaa saman alustan ystävällisellä, paikan päällä annettavalla tuella omalla kielelläsi.",
    offices: [
      { country: "Suomi", city: "Helsinki — Pääkonttori" },
      { country: "Iso-Britannia ja Irlanti", city: "Lontoo" },
      { country: "Ruotsi", city: "Tukholma" },
      { country: "Saksa", city: "Frankfurt" },
    ],
    goToSite: "Siirry verkkosivustolle",
  },
  cta: {
    title: "Valmiina luomaan merkityksellisiä kokemuksia?",
    body: "Katso, miten Webropol auttaa kuuntelemaan, ymmärtämään ja toimimaan — varaa henkilökohtainen esittely tiimiltämme jo tänään.",
    demo: "Varaa esittely",
    login: "Kirjaudu Webropoliin",
    points: [
      "Maksuton ja sitoumukseton esittely",
      "Käyttöönotto päivissä, ei kuukausissa",
      "Paikallinen tuki omalla kielelläsi",
    ],
  },
  footer: {
    about:
      "Monipuolisin kysely- ja raportointialusta edistyneillä tekoälyominaisuuksilla. Olemme kumppanisi sellaisten asiakas- ja työntekijäkokemusten luomisessa, joilla on todella merkitystä.",
    linkedin: "Webropol LinkedInissä",
    columns: [
      {
        title: "Alusta",
        links: [
          "Kyselyeditori",
          "Raportointi ja analytiikka",
          "Tekoälyoivallukset",
          "Integraatiot",
          "Saavutettavuus",
        ],
      },
      {
        title: "Ratkaisut",
        links: [
          "Työntekijäkokemus",
          "Asiakaskokemus",
          "360°-arvioinnit",
          "Tapahtumat ja palaute",
          "Tutkimusprojektit",
        ],
      },
      {
        title: "Yritys",
        links: ["Tietoa meistä", "Asiakkaat", "Ura", "Kumppanit", "Yhteystiedot"],
      },
      {
        title: "Resurssit",
        links: ["Tukikeskus", "Webinaarit", "Blogi", "Tietoturva ja GDPR", "Palvelun tila"],
      },
    ],
    badges: [
      "Cyber Essentials -sertifioitu",
      "WCAG 2.1 AA",
      "GDPR-yhteensopiva",
      "ISO 27001",
    ],
    accessibility: "Saavutettavuusseloste",
    privacy: "Tietosuojaseloste",
    login: "Kirjaudu",
  },
};
