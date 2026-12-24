/**
 * Seed entries for `people`, `partners`, and `posts` (both FI and EN).
 */

import { ptBlock, ptParagraphs } from "./pt-helpers.mjs";

const PEOPLE_DATA = [
  // Hallitus (Board)
  {
    key: "olga",
    name: "Olga Hellman",
    groups: ["hallitus", "hairintayhdyshenkilo"],
    email: "olga.u.hellman@turkuamk.fi",
    phone: "045 670 5011",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026.png",
    sort_order: 1,
    fi: { title: "Hallituksen puheenjohtaja" },
    en: { title: "Chairperson of the Board" },
  },
  {
    key: "duy",
    name: "Duy Nguyen",
    groups: ["hallitus"],
    email: "duy.q.nguyen@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-1.png",
    sort_order: 2,
    fi: { title: "Hallituksen varapuheenjohtaja", role: "Tapahtumat" },
    en: { title: "Vice Chairperson of the Board", role: "Events" },
  },
  {
    key: "milla",
    name: "Milla Mesiranta",
    groups: ["hallitus"],
    email: "milla.mesiranta1@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-3.png",
    sort_order: 3,
    fi: { title: "Hallituksen jäsen", role: "Tapahtumat ja viestintä" },
    en: { title: "Board Member", role: "Events and Communications" },
  },
  {
    key: "jasmin",
    name: "Jasmin Anttila",
    groups: ["hallitus", "hairintayhdyshenkilo"],
    email: "jasmin.anttila1@turkuamk.fi",
    image_url: "https://opiskelijakunta.net/wp-content/uploads/2025/01/4_108.png",
    sort_order: 4,
    fi: { title: "Hallituksen jäsen", role: "Koulutuspolitiikka" },
    en: { title: "Board Member", role: "Educational Policy" },
  },
  {
    key: "stiina",
    name: "Stiina Yläkoski",
    groups: ["hallitus"],
    email: "stiina.ylakoski1@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-6.png",
    sort_order: 5,
    fi: { title: "Hallituksen jäsen", role: "Sosiaalipolitiikka" },
    en: { title: "Board Member", role: "Social Policy" },
  },
  {
    key: "toni",
    name: "Toni Haila",
    groups: ["hallitus", "hairintayhdyshenkilo"],
    email: "toni.haila1@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-7.png",
    sort_order: 6,
    fi: { title: "Hallituksen jäsen", role: "Yhteisö ja aktiivit" },
    en: { title: "Board Member", role: "Community and Volunteers" },
  },
  {
    key: "miska",
    name: "Miska Risku",
    groups: ["hallitus"],
    email: "miska.risku1@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-4.png",
    sort_order: 7,
    fi: { title: "Hallituksen jäsen", role: "Hallinto ja talous" },
    en: { title: "Board Member", role: "Administration and Finance" },
  },

  // Henkilökunta (Staff)
  {
    key: "marko",
    name: "Marko Grönlund",
    groups: ["henkilokunta"],
    email: "marko.gronlund@turkuamk.fi",
    phone: "0456706650",
    image_url: "https://opiskelijakunta.net/wp-content/uploads/2024/06/4_58.png",
    sort_order: 11,
    fi: { title: "Toiminnanjohtaja" },
    en: { title: "Executive Director" },
  },
  {
    key: "jukka-pekka",
    name: "Jukka-Pekka Salmela",
    groups: ["henkilokunta"],
    email: "jukka.salmela@turkuamk.fi",
    phone: "0413123874",
    image_url: "https://opiskelijakunta.net/wp-content/uploads/2024/06/5_44.png",
    sort_order: 12,
    fi: { title: "Edunvalvonnan asiantuntija" },
    en: { title: "Advocacy Specialist" },
  },
  {
    key: "aino",
    name: "Aino Mustalahti",
    groups: ["henkilokunta"],
    email: "aino.mustalahti@turkuamk.fi",
    phone: "0458814050",
    image_url: "https://opiskelijakunta.net/wp-content/uploads/2024/06/Nimeton-malli-18.png",
    sort_order: 13,
    fi: { title: "Viestinnän ja opiskelijakulttuurin asiantuntija" },
    en: { title: "Communications and Student Culture Specialist" },
  },
  {
    key: "mauri",
    name: "Mauri",
    groups: ["henkilokunta"],
    email: "mauri@opiskelijakunta.net",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2023/04/Nimeton-suunn.malli-33-min.jpg",
    sort_order: 14,
    fi: { title: "Siisteys- ja puhtaanapitovastaava" },
    en: { title: "Cleanliness and Maintenance Officer" },
  },

  // Edustajisto (Representative Council)
  {
    key: "niilo",
    name: "Niilo Tähti",
    groups: ["edustajisto"],
    email: "niilo.tahti1@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-5.png",
    sort_order: 21,
    fi: { title: "Edustajiston puheenjohtaja" },
    en: { title: "Chairperson of the Representative Council" },
  },
  {
    key: "ville",
    name: "Ville Soikkeli",
    groups: ["edustajisto", "hairintayhdyshenkilo"],
    email: "ville.soikkeli1@turkuamk.fi",
    image_url:
      "https://opiskelijakunta.net/wp-content/uploads/2026/01/Hallituskuvat-kotisivuille-2026-8.png",
    sort_order: 22,
    fi: { title: "Edustajiston varapuheenjohtaja" },
    en: { title: "Vice Chairperson of the Representative Council" },
  },
];

export function buildPeopleEntries() {
  const entries = [];
  for (const person of PEOPLE_DATA) {
    const shared = {
      name: person.name,
      groups: person.groups,
      email: person.email,
      ...(person.phone ? { phone: person.phone } : {}),
      image_url: person.image_url,
      sort_order: person.sort_order,
    };

    entries.push({
      id: `person:${person.key}:fi`,
      slug: person.key,
      locale: "fi",
      status: "published",
      data: {
        ...shared,
        title: person.fi.title,
        ...(person.fi.role ? { role: person.fi.role } : {}),
      },
    });

    entries.push({
      id: `person:${person.key}:en`,
      slug: person.key,
      locale: "en",
      translationOf: `person:${person.key}:fi`,
      status: "published",
      data: {
        ...shared,
        title: person.en.title,
        ...(person.en.role ? { role: person.en.role } : {}),
      },
    });
  }
  return entries;
}

const PARTNERS_DATA = [
  {
    key: "elba",
    name: "ELBA ry",
    image_url: "/images/partners/Elba-logo.jpg",
    link: "https://www.facebook.com/opiskelijayhdistyselba/",
  },
  {
    key: "mome",
    name: "MoMe ry",
    image_url: "/images/partners/Mome-Logo-min.jpg",
    link: "https://www.facebook.com/mometurku/",
  },
  {
    key: "tasokas",
    name: "Tasokas ry",
    image_url: "/images/partners/Tasokas-Logo-min.jpg",
    link: "https://nouw.com/tasokasry",
  },
  {
    key: "suukko",
    name: "SUUKKO ry",
    image_url: "/images/partners/suukko-logo-min.jpg",
    link: "https://suukottaa.blogspot.com/",
  },
  {
    key: "tio",
    name: "TIO ry",
    image_url: "/images/partners/tio-logo-min.jpg",
    link: "https://www.tio.fi/",
  },
  {
    key: "toy",
    name: "TOY ry",
    image_url: "/images/partners/TOY-logo-min.jpg",
    link: "https://www.toyry.fi/",
  },
  {
    key: "trade",
    name: "TRADE ry",
    image_url: "/images/partners/Trade-logo-min.jpg",
    link: "https://tradery.fi/",
  },
  {
    key: "tsts",
    name: "TSTS ry",
    image_url: "/images/partners/TSTS-logo-min.jpg",
    link: "https://www.tstsry.fi/",
  },
  {
    key: "trok",
    name: "TROK ry",
    image_url: "/images/partners/TROK-logo-min.jpg",
    link: "https://trok.fi/",
  },
  {
    key: "collegium-musicum-turku",
    name: "Collegium Musicum Turku ry",
    image_url: "/images/partners/CMTlogo-min.jpg",
    link: "http://www.cmtorkesteri.fi/",
  },
  {
    key: "turun-wappuradio",
    name: "Turun Wappuradio",
    image_url: "/images/partners/wappuradio-logo-min.jpg",
    link: "https://www.turunwappuradio.com/",
  },
  {
    key: "esn-uni-turku",
    name: "ESN Uni Turku",
    image_url: "/images/partners/esn-logo.jpg",
    link: "https://esnuniturku.fi/",
  },
  {
    key: "tukores",
    name: "TuKoRes ry",
    image_url: "/images/partners/tukores-logo.jpg",
    link: "https://www.tukores.fi/",
  },
  {
    key: "beer-pong-turku",
    name: "Beer Pong Turku ry",
    image_url: "/images/partners/bbt-logo.png",
    link: "https://www.beerpongturku.fi/",
  },
  {
    key: "tuas-tornadoes",
    name: "TUAS Tornadoes",
    image_url: "/images/partners/tuas-torpedoes-logo.jpg",
    link: "https://www.facebook.com/TUASTornadoes/",
  },
  {
    key: "kings-of-kupittaa",
    name: "Kings of Kupittaa Ry",
    image_url: "/images/partners/kings-logo.png",
    link: "https://www.instagram.com/kingsofkupittaa/",
  },
];

export function buildPartnerEntries() {
  return PARTNERS_DATA.map((partner, index) => ({
    id: `partner:${partner.key}`,
    slug: partner.key,
    locale: "fi",
    status: "published",
    data: {
      name: partner.name,
      category: "kumppaniyhdistykset",
      image_url: partner.image_url,
      link: partner.link,
      sort_order: index + 1,
    },
  }));
}

export function buildBlogPostEntries() {
  return [
    {
      id: "post:uuden-opiskelijan-opas:fi",
      slug: "uuden-opiskelijan-opas-2026",
      locale: "fi",
      status: "published",
      data: {
        title: "Tervetuloa Turun AMK:iin – Uuden opiskelijan opas on täällä!",
        excerpt:
          "Aloitatko opinnot Turun ammattikorkeakoulussa? Kokosimme Uuden opiskelijan oppaaseen tärkeimmät vinkit opiskelijakortista, tapahtumista, eduista ja kampuselämästä.",
        published_date: "2026-08-15T09:00:00.000Z",
        featured_image_url:
          "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-3-min.jpg",
        featured_image_alt: "Turun AMK:n uudet opiskelijat kampuksella",
        content: [
          ...ptParagraphs([
            "Lämpimästi tervetuloa Turun ammattikorkeakouluun ja osaksi opiskelijakunta TUOn yhteisöä! Uuden opiskelijan oppaasta löydät kaiken tarvittavan sujuvaan opintojen aloitukseen Turussa ja Salossa.",
            "Oppaassa kerromme muun muassa digitaalisen opiskelijakortin käyttöönotosta Kide.appissa, HAKA-tunnistautumisesta, syksyn Keltanokkabileistä (KNB), TUO Loungen palveluista sekä opiskelijoiden edunvalvonnasta.",
          ]),
          ptBlock([
            "Voit lukea ja ladata oppaan suoraan täältä: ",
            {
              text: "Uuden opiskelijan opas (PDF)",
              href: "/documents/Uuden-opiskelijan-opas.pdf",
              blank: true,
            },
            ".",
          ]),
          ptBlock([
            "Nähdään EduCityn 2. kerroksen TUO Loungessa! Jos tarvitset apua jäsenyyden tai opiskelijakortin kanssa, piipahda paikalla tai tutustu ",
            { text: "jäsenyyssivuumme", href: "/jasenyys" },
            ".",
          ]),
        ],
      },
    },
    {
      id: "post:uuden-opiskelijan-opas:en",
      slug: "new-students-guide-2026",
      locale: "en",
      translationOf: "post:uuden-opiskelijan-opas:fi",
      status: "published",
      data: {
        title: "Welcome to Turku UAS – The New Student's Guide is here!",
        excerpt:
          "Starting your studies at Turku University of Applied Sciences? Our New Student's Guide covers everything from student cards and benefits to events and campus life.",
        published_date: "2026-08-15T09:00:00.000Z",
        featured_image_url:
          "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-3-min.jpg",
        featured_image_alt: "New Turku UAS students on campus",
        content: [
          ...ptParagraphs([
            "A warm welcome to Turku University of Applied Sciences and the Student Union TUO community! The New Student's Guide brings together everything you need for a smooth start to student life in Turku and Salo.",
            "Inside the guide, you will find instructions for activating your digital student card in Kide.app, completing HAKA authentication, joining autumn events like Keltanokkabileet (KNB), visiting TUO Lounge, and knowing where to turn for student advocacy.",
          ]),
          ptBlock([
            "Read or download the full guide here: ",
            {
              text: "New Student's Guide (PDF)",
              href: "/documents/New-students-guide.pdf",
              blank: true,
            },
            ".",
          ]),
          ptBlock([
            "Come say hello at TUO Lounge on the 2nd floor of EduCity! If you have questions about joining TUO or activating your student card, check out our ",
            { text: "Membership page", href: "/en/membership" },
            ".",
          ]),
        ],
      },
    },
    {
      id: "post:hallitus-2026:fi",
      slug: "tuon-hallitus-2026-esittelyssa",
      locale: "fi",
      status: "published",
      data: {
        title: "Opiskelijakunta TUOn hallitus 2026 esittelyssä",
        excerpt:
          "Vuoden 2026 hallitus on aloittanut työnsä opiskelijoiden edunvalvonnan, tapahtumien ja yhteisöllisyyden parissa. Tutustu hallituksen jäseniin ja vastuualueisiin.",
        published_date: "2026-01-20T10:00:00.000Z",
        featured_image_url:
          "https://opiskelijakunta.net/wp-content/uploads/2026/01/FIN-InfoTUOkio-2026-kevat-3.png",
        featured_image_alt: "Opiskelijakunta TUOn hallitus 2026",
        content: [
          ...ptParagraphs([
            "Opiskelijakunta TUOn uusi hallitus on käynnistänyt toimintavuoden 2026 täydellä energialla. Edustajiston valitsema seitsenhenkinen hallitus toteuttaa toimintasuunnitelmaa yhdessä henkilöstön, aktiivien ja kumppaniyhdistysten kanssa.",
            "Tänä vuonna painotamme erityisesti koulutus- ja sosiaalipoliittista edunvalvontaa, opiskelijoiden hyvinvointia sekä entistä saavutettavampia tapahtumia niin Turussa kuin Salossa.",
          ]),
          ptBlock([
            "Kaikkien hallituksen jäsenten yhteystiedot ja vastuualueet löydät ",
            { text: "Opiskelijakunta-sivulta", href: "/opiskelijakunta#hallitus" },
            ". Ota rohkeasti yhteyttä tai tule juttelemaan TUO Loungeen!",
          ]),
        ],
      },
    },
    {
      id: "post:hallitus-2026:en",
      slug: "meet-the-tuo-board-2026",
      locale: "en",
      translationOf: "post:hallitus-2026:fi",
      status: "published",
      data: {
        title: "Meet the Student Union TUO Board for 2026",
        excerpt:
          "TUO's 2026 Board has kicked off the year working on student advocacy, events, and campus community. Get to know the board members and their areas of responsibility.",
        published_date: "2026-01-20T10:00:00.000Z",
        featured_image_url:
          "https://opiskelijakunta.net/wp-content/uploads/2026/01/FIN-InfoTUOkio-2026-kevat-3.png",
        featured_image_alt: "Student Union TUO Board 2026",
        content: [
          ...ptParagraphs([
            "The new Student Union TUO Board has launched the 2026 term with full energy. Elected by the Representative Council, the seven-member board implements TUO's action plan together with our staff, student volunteers, and partner associations.",
            "This year our key priorities include educational and social policy advocacy, student well-being, and accessible, welcoming events across both Turku and Salo campuses.",
          ]),
          ptBlock([
            "You can find contact details and responsibilities for every board member on the ",
            { text: "Student Union page", href: "/en/student-union#hallitus" },
            ". Feel free to reach out anytime or stop by TUO Lounge!",
          ]),
        ],
      },
    },
    {
      id: "post:tuo-lounge-kevat:fi",
      slug: "tuo-lounge-kutsuu-kampukselle",
      locale: "fi",
      status: "published",
      data: {
        title: "TUO Lounge kutsuu kahville, pelaamaan ja hakemaan haalarimerkkejä",
        excerpt:
          "EduCityn toisen kerroksen TUO Lounge on opiskelijoiden yhteinen olohuone. Tule tapaamaan henkilökuntaa, lainaamaan pelivälineitä tai päivittämään haalarimerkkikokoelmasi.",
        published_date: "2026-02-10T11:30:00.000Z",
        featured_image_url:
          "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-4-min.jpg",
        featured_image_alt: "TUO Lounge EduCityssä",
        content: [
          ...ptParagraphs([
            "Kaipaatko taukoa luentojen väliin? TUO Lounge EduCityn 2. kerroksessa (2069 Kahvio -tila) on avoinna arkisin klo 10–15. Voit tulla pelaamaan biljardia tai PlayStationia, keittämään kahvia tai kysymään apua opiskeluarjen pulmiin.",
            "Loungesta löydät myös KampusKaupan tuotteet, Turku AMK -vaatteet sekä uusimmat haalarimerkit jäsenhintaan. Lisäksi voit lainata lauta- ja ulkopelejä sekä termareita iltojen viettoon.",
          ]),
          ptBlock([
            "Katso tarkemmat aukioloajat ja yhteystiedot ",
            { text: "Yhteystiedot-sivulta", href: "/yhteystiedot#lounge" },
            ".",
          ]),
        ],
      },
    },
    {
      id: "post:tuo-lounge-kevat:en",
      slug: "visit-tuo-lounge-on-campus",
      locale: "en",
      translationOf: "post:tuo-lounge-kevat:fi",
      status: "published",
      data: {
        title: "TUO Lounge welcomes you for coffee, games, and overall patches",
        excerpt:
          "Located on the 2nd floor of EduCity, TUO Lounge is our shared student living room. Drop in to meet staff, borrow game gear, or pick up Turku UAS merch and patches.",
        published_date: "2026-02-10T11:30:00.000Z",
        featured_image_url:
          "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-4-min.jpg",
        featured_image_alt: "TUO Lounge at EduCity",
        content: [
          ...ptParagraphs([
            "Looking for a place to unwind between lectures? TUO Lounge on the 2nd floor of EduCity (room 2069 Kahvio) is generally open on weekdays from 10:00 to 15:00. Stop by for billiards or PlayStation, a cup of coffee, or support with student life questions.",
            "At the Lounge you can also shop Campus Shop merchandise, Turku UAS hoodies and tees, and overall patches at member prices — or borrow board games, outdoor games, and thermoses for student hangouts.",
          ]),
          ptBlock([
            "See opening hours and contact details on the ",
            { text: "Contact page", href: "/en/contact#lounge" },
            ".",
          ]),
        ],
      },
    },
  ];
}
