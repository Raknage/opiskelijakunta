/**
 * All 9 Finnish CMS pages seeded from existing src/pages/*.astro content.
 */

import { block, ptBlock, ptList, ptParagraphs } from "./pt-helpers.mjs";

const RULES_PDF = encodeURI(
  "/documents/Turun ammattikorkeakoulun opiskelijakunta – TUO säännöt.pdf",
);
const ADMIN_RULES_PDF = encodeURI(
  "/documents/Turun ammattikorkeakoulun opiskelijakunta - TUO_Johto- ja hallintosäännöt 2027.pdf",
);
const NEW_STUDENT_GUIDE_FI = "/documents/Uuden-opiskelijan-opas.pdf";

export function buildFinnishPages() {
  return [
    // 1. Etusivu (/)
    {
      id: "page:home:fi",
      slug: "etusivu",
      locale: "fi",
      status: "published",
      data: {
        title: "Turun ammattikorkeakoulun opiskelijakunta",
        page_key: "home",
        description:
          "Turun ammattikorkeakoulun opiskelijakunta | TUO – Luomassa parempaa opiskelijaelämää.",
        nav_order: 0,
        show_in_nav: false,
        submenu: [],
        layout: [
          block("hero", {
            title: "Luomassa parempaa opiskelijaelämää",
            variant: "home",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-12-min-1.jpg",
            overlay: false,
          }),
          block("feature_cards", {
            overlap: true,
            cards: [
              {
                icon: "heart",
                title: "Opiskelijakunta",
                description: "Yhdessä parempaa opiskelijaelämää",
                cta_label: "Lue lisää",
                cta_href: "/opiskelijakunta",
                cta_external: false,
              },
              {
                icon: "star",
                title: "Liity jäseneksi",
                description: "Tule osaksi yhteisöämme!",
                cta_label: "Lue lisää",
                cta_href: "/jasenyys",
                cta_external: false,
              },
              {
                icon: "coffee",
                title: "TUO lounge",
                description: "Yhteisömme kohtaamispaikka",
                cta_label: "Lue lisää",
                cta_href: "/palvelut",
                cta_external: false,
              },
              {
                icon: "shopping-cart",
                title: "Verkkokauppa",
                description: "Osaksi yhteisöä kotisohvalta",
                cta_label: "Lue lisää",
                cta_href:
                  "https://kide.app/community/b7ba5770-37be-47e6-bafa-d0dd10fc520e/products",
                cta_external: true,
              },
            ],
          }),
          block("recent_blogs", {
            limit: 3,
            show_cta: true,
            cta_label: "Katso kaikki",
            cta_href: "/blogi",
          }),
          block("instagram_feed", {
            limit: 6,
            title: "Seuraa meitä Instagramissa",
            handle: "opiskelijakunta_tuo",
            show_cta: true,
          }),
          block("carousel_section", {
            variant: "strip",
            buttons: true,
            delay: 3000,
            surface: "default",
            slides: [
              {
                image_url: "https://opiskelijakunta.net/wp-content/uploads/2024/06/2_85.png",
                alt: "Yhteistyökumppanit",
                href: "/opiskelijakunta/#yhdistykset",
                external: false,
              },
              {
                image_url:
                  "https://opiskelijakunta.net/wp-content/uploads/2023/08/tok-logo-min.jpg",
                alt: "TOK",
                href: "https://tok.fi/s-etukortti/opiskelijalle",
                external: true,
              },
              {
                image_url: "https://opiskelijakunta.net/wp-content/uploads/2026/03/TS-logo.jpg",
                alt: "Turun Sanomat",
                href: "https://asiakaspalvelu.ts.fi/tilaa/opiskelija/",
                external: true,
              },
              {
                image_url:
                  "https://opiskelijakunta.net/wp-content/uploads/2023/05/Unica_TUOnettisivut600x600-min.jpg",
                alt: "Unica",
                href: "https://www.unica.fi/ravintolat/",
                external: true,
              },
              {
                image_url: "https://opiskelijakunta.net/wp-content/uploads/2024/01/2_33.png",
                alt: "Panda Turva",
                href: "https://pandaturva.fi/",
                external: true,
              },
              {
                image_url:
                  "https://opiskelijakunta.net/wp-content/uploads/2023/02/Nimeton-suunn.malli-16-min.jpg",
                alt: "Viking Line",
                href: "https://www.vikingline.fi/",
                external: true,
              },
            ],
          }),
        ],
      },
    },

    // 2. Opiskelijakunta (/opiskelijakunta)
    {
      id: "page:student-union:fi",
      slug: "opiskelijakunta",
      locale: "fi",
      status: "published",
      data: {
        title: "Opiskelijakunta",
        page_key: "student-union",
        description:
          "Tietoa Turun ammattikorkeakoulun opiskelijakunnasta – hallitus, henkilökunta, edustajisto ja kumppaniyhdistykset.",
        nav_order: 1,
        show_in_nav: true,
        submenu: [
          { label: "Tietoa meistä", href: "#meista", external: false },
          {
            label: "Materiaalipankki",
            href: "https://drive.google.com/drive/folders/1SEF2-BdoH69qyV8FtQBjdjrWZJWuvBKM?usp=share_link",
            external: true,
          },
          { label: "Hallitus", href: "#hallitus", external: false },
          { label: "Henkilökunta", href: "#henkilokunta", external: false },
          { label: "Edustajisto", href: "#edustajisto", external: false },
          { label: "Kumppaniyhdistykset", href: "#yhdistykset", external: false },
        ],
        layout: [
          block("hero", {
            title: "Opiskelijakunta",
            variant: "page",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-9-min.jpg",
            overlay: true,
          }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "meista",
            title: "Tietoa opiskelijakunnasta",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-9-min.jpg",
            image_alt: "Opiskelijakunta TUO",
            body: [
              ...ptParagraphs([
                "Turun ammattikorkeakoulun opiskelijakunta - TUOn tarkoitus on valvoa opiskelijoiden etua ja tuoda opiskelijoiden ääni kuuluviin ammattikorkeakoulussa ja kaupunkien päätöksenteossa - Salossa ja Turussa. TUO on uskonnollisesti ja poliittisesti sitoutumaton sekä ammattiyhdistyksistä riippumaton.",
                "Opiskelijakunta TUOn jäsenenä saat monenlaisia etuja sekä paikallisesti että valtakunnallisesti. Saat esimerkiksi alennuksia tapahtumalipuista ja yhteistyöyritysten palveluista sekä henkilökohtaista apua ja tukea opiskelijaelämän ongelmatilanteissa.",
              ]),
              ptBlock([
                "Tutustu myös uuden opiskelijan tärkeimpiin vinkkeihin: ",
                { text: "Uuden opiskelijan opas (PDF)", href: NEW_STUDENT_GUIDE_FI, blank: true },
                ".",
              ]),
            ],
          }),
          block("accordion_section", {
            columns: "3",
            width: "default",
            group_name: "saannot",
            items: [
              {
                title: "Strategia",
                content:
                  "Opiskelijakunnan strategia ohjaa toimintaa useammalle vuodelle. Strategia ohjaa kaikkea toimintaa opiskelijakunnassa.\n\nOpiskelijakunnan strategian löydät [täältä](https://drive.google.com/file/d/1kaxYQDjE1ld2hR7-TN2nRncl9Wd2h6R2/view?usp=sharing)",
              },
              {
                title: "Säännöt",
                content: `Opiskelijakunnan säännöt ohjaavat toimintaa ja pitävät sisällään mm. edustajiston ja hallituksen toimintaa.\n\nOpiskelijakunnan säännöt löydät [täältä](${RULES_PDF})!`,
              },
              {
                title: "Johto- ja hallintosääntö",
                content: `Opiskelijakunnan johto- ja hallintosääntö tarkentaa sääntöjä ja keskittyy enemmän käytännön asioihin.\n\nOpiskelijakunnan johto- ja hallintosäännön löydät [täältä](${ADMIN_RULES_PDF})!`,
              },
            ],
          }),
          block("split_section", {
            section_id: "hallitus",
            title: "Hallitus",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2026/01/FIN-InfoTUOkio-2026-kevat-3.png",
            image_alt: "TUOn hallitus",
            body: ptParagraphs([
              "Opiskelijakunta TUOn hallituksen valitsee opiskelijoista koostuva edustajistomme kalenterivuodeksi kerrallaan. Nämä opiskelijakunnan operatiivisen toiminnan toteuttajat noudattavat edustajiston hyväksymää toimintasuunnitelmaa sekä edustavat opiskelijoita niin päättävissä tärkeissä pöydissä kuin erilaisissa opiskelijatapahtumissa ja vapaamuotoisissa tilaisuuksissa. Hallituksen jäsenet toimivat tiiviissä yhteistyössä opiskelijakunnan henkilöstön kanssa opiskelijan paremman huomisen eteen.",
              "Hallituksen jäsenet ovat täällä koko yhteisöä varten. Voit aina ottaa yhteyttä meihin tai ottaa käytävällä hihasta kiinni. Olemme täällä juuri sinua varten.",
            ]),
          }),
          block("people_gallery", { group: "hallitus", contained: true }),
          block("split_section", {
            section_id: "henkilokunta",
            title: "Henkilökunta",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2024/06/Nimeton-malli-16.png",
            image_alt: "TUOn henkilökunta",
            body: ptParagraphs([
              "Opiskelijakunnan päivittäistä toimintaa toimistolla pyörittää henkilöstö yhdessä hallituksen kanssa. Henkilöstön jäsenet toimivat hallituksen tukena toteuttamassa edustajiston hyväksymää toimintasuunnitelmaa. Kaikki henkilöstön jäsenet auttavat niin opiskelijaedustajia, edustajistoa kuin kaikkia yhteisömme jäseniä.",
              "Meidät tavoitat eripäivinä TUO Loungesta tai sitten suosittelemme ottamaan yhteyttä sähköpostilla. Aina kun näet meidät käytävillä kävelemässä, niin ota hihasta kiinni, jos haluat jutella. Olemme täällä kaikkien yhteisön jäsenten tukena sekä apuna tilanteessa kuin tilanteessa.",
            ]),
          }),
          block("people_gallery", { group: "henkilokunta", contained: true }),
          block("split_section", {
            section_id: "edustajisto",
            title: "Edustajisto",
            reverse: true,
            media_mode: "people",
            people_group: "edustajisto",
            body: ptParagraphs([
              "Opiskelijakunta TUOta johtaa 21-jäseninen edustajisto, joka kokoontuu vähintään kolme kertaa vuodessa. Edustajisto valitaan vaalilla syksyisin ja sen toimikausi on kalenterivuosi. Jokaisella opiskelijakunnan jäsenellä on mahdollisuus sekä asettua ehdolle että äänestää edustajistovaaleissa.",
              "Edustajisto päättää toimintasuunnitelmasta ja talousarviosta, hyväksyy toimintakertomuksen ja tilinpäätöksen, määrittelee jäsenmaksun suuruuden sekä päättää mahdollisista sääntömuutoksista. Lisäksi edustajisto mm. valitsee TUOn hallituksen ja opiskelijaedustajat Turun ammattikorkeakoulun hallitukseen ja opintotukilautakuntaan.",
              "Ryhmäpuheenjohtajan tehtävä on edistää tiedonkulkua edustajiston puheenjohtajiston ja oman ryhmänsä välillä. Ryhmäpuheenjohtaja voi myös johtaa ryhmänsä toimintaa järjestämällä ryhmätapaamisia, joissa päätettävistä asioista käydään keskustelua ryhmän kesken.",
              "Opiskelijakunnan ohjesääntöjen mukaan edustajiston puheenjohtaja on opiskelijakunnan puheenjohtaja. Edustajiston sihteerinä toimii opiskelijakunnan toiminnanjohtaja.",
            ]),
          }),
          block("accordion_section", {
            columns: "3",
            width: "default",
            items: [
              {
                title: "Tekniikan Taitajat",
                content:
                  "Varsinaiset jäsenet:\n\nOona Kaarmela\nEetu Pärssinen\nSara Sandberg\nRoope Autio\nAnniina Mattila",
              },
              {
                title: "Tradenomivaikuttajat",
                content:
                  "Varsinaiset jäsenet:\n\nIitu Kuusrainen\nMiska Risku\nHenri Tran\nKitisak Paanmongkhon\nHannah Nurmi\nRoosa Mustonen\nJuulia Tuomenharju\nMinna Lielahti\nElli Nikula",
              },
              {
                title: "TUTA-lista",
                content: "Varsinaiset jäsenet:\n\nPyry Murtoniemi\nTuomas Mäkelä",
              },
              {
                title: "Punavihreälista",
                content: "Varsinaiset jäsenet:\n\nMilla Mesiranta",
              },
              {
                title: "SOTE-lista",
                content: "Varsinaiset jäsenet:\n\nJesse Mäki\nAamu Keinänen",
              },
              {
                title: "Taideakatemia",
                content: "Varsinaiset jäsenet:\n\nHeta Lääkkö\nVeikko Peräkorpi",
              },
            ],
          }),
          block("split_section", {
            section_id: "yhdistykset",
            title: "Kumppaniyhdistykset",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-12-min.jpg",
            image_alt: "TUOn kumppaniyhdistykset",
            body: ptParagraphs([
              "Turun ammattikorkeakoulussa toimii eri koulutusalojen opiskelijoita varten myös monia koulutusalayhdistyksiä. Koulutusalayhdistykset valvovat opiskelijoiden etuja koulutusalakohtaisesti yhdessä TUOn kanssa.",
              "Koulutusalayhdistyksillä voi olla edunvalvonta-, koulutuspoliittisia ja sosiaalipoliittisia vastaavia, jotka edustavat omaa alaa opettajankokouksissa, keräävät opiskelijoilta palautetta, osallistuvat TUOn edunvalvontatapaamisiin ja tuovat palautetta koulutusohjelmalta opiskelijoille.",
              "Koulutusalayhdistyksien lisäksi TUOn kumppaniyhdistykseksi voivat hakea yhdistykset, joilla on jäseninä Turun ammattikorkeakoulun opiskelijoita. Lisää voit lukea materiaalipankin kumppaniyhdistysohjesäännöstä.",
            ]),
          }),
          block("partners_gallery", { category: "kumppaniyhdistykset" }),
        ],
      },
    },

    // 3. Jäsenyys (/jasenyys)
    {
      id: "page:membership:fi",
      slug: "jasenyys",
      locale: "fi",
      status: "published",
      data: {
        title: "Jäsenyys",
        page_key: "membership",
        description:
          "Liity opiskelijakunta TUOn jäseneksi – jäsenedut, digitaalinen opiskelijakortti ja jäsenyyden ehdot.",
        nav_order: 2,
        show_in_nav: true,
        submenu: [
          { label: "Liity jäseneksi", href: "#liity", external: false },
          { label: "Jäsenedut", href: "#edut", external: false },
          { label: "Jäsenyyden ehdot", href: "#ehdot", external: false },
        ],
        layout: [
          block("hero", { title: "Jäsenyys", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "liity",
            title: "Luomassa parempaa opiskelijayhteisöä!",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-3-min.jpg",
            image_alt: "Opiskelijayhteisö",
            cta_label: "Liity jäseneksi Kide.appissa",
            cta_href: "https://kide.app/fi/memberships/32252127-03f1-4d1e-abdf-9755cdd5e849",
            cta_external: true,
            body: [
              ...ptParagraphs([
                "Tervetuloa mukaan luomaan vieläkin parempaa opiskelijayhteisöä meille kaikille. Opiskelijakunta TUO ei olisi mitään ilman sen jäseniä ja heidän ajatuksiaan sekä ideoita minkälainen on Suomen paras yhteisö. Haluamme olla luomassa yhdessä parasta yhteisöä meille kaikille, mutta tarvitsemme juuri sinua avuksi. Oletko valmis tulemaan mukaan?",
                "Yhteisön kehittämiseen osallistuvat niin jäsenemme, edustajistomme, hallituksemme kuin henkilökuntamme. Haluamme kaikki olla omalta osaltamme luomassa opiskelijan parempaa huomista ja hyvinvoivaa yhteisöä meille kaikille. Toivottavasti sinäkin lähdet mukaan luomaan entistä parempaa yhteisöä.",
                "Olemme aktiivisesti mukana OPKU+ yhteistyössä luomassa uusia etuja, palveluita sekä toimintaa paremman opiskelijaelämän tueksi. Uskomme, että opiskelijoiden asioiden parantaminen etenee yhteistyöllä. Jäsenenämme pääset osaksi tätäkin yhteistyötä sekä tulevaisuuden luomista.",
              ]),
              ptBlock("Liity jäseneksi tästä", { style: "h4" }),
            ],
          }),
          block("stat_panel", {
            items: [
              { value: "1600+", label: "Jäseniä" },
              { value: "10", label: "Omia tapahtumia" },
              { value: "1000+", label: "Etuja" },
              { value: "25+", label: "Muita alennettuja tapahtumia" },
            ],
          }),
          block("split_section", {
            section_id: "edut",
            title: "Jäsenedut",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-6-min.jpg",
            image_alt: "TUOn jäsenedut",
            body: [
              ...ptParagraphs([
                "TUOn jäsenyys on avain huikeisiin jäsenetuihin niin paikallisesti kuin valtakunnallisesti. Jäsenenä saat eksklusiivisia vaihtuvia etuja sekä alennusta TUO Loungen tuotteista, kuten haalarimerkeistä ja Turku AMK-brändituotteista. TUOn jäsenet saavat myös merkittäviä alennuksia tapahtumistamme.",
                "Jäsenenämme saat lisäksi ASK-, Helga-, HUMAKO-, Laureamko-, METKA-, JAMKO- ja O’Diako-opiskelijakuntien tuotteet sekä tapahtumat edullisempaan jäsenhintaan. Jos esimerkiksi haluat osallistua kyseisten opiskelijakuntien tapahtumiin, niin muista hyödyntää jäsenetusi.",
                "TUOlta saat myös henkilökohtaista neuvontaa ja apua opiskelun ongelmatilanteissa. TUOn asiantuntijat sekä häirintäyhdyshenkilöt ovat jäseniemmekin käytössä opiskeluun liittyvien haasteiden ratkaisemisessa. Voit myös kääntyä oikeusaputoimikunnan puoleen esimerkiksi vuokrasopimuksen teon kanssa.",
              ]),
              ptBlock([
                "TUO-jäsenyys tarkoittaa siis tätä ja paljon muuta. Voit liittyä jäseneksi ",
                {
                  text: "tästä",
                  href: "https://kide.app/fi/memberships/32252127-03f1-4d1e-abdf-9755cdd5e849",
                  blank: true,
                },
                "!",
              ]),
            ],
          }),
          block("accordion_section", {
            columns: "2",
            width: "default",
            items: [
              {
                title: "Tapahtumat",
                content:
                  "Opiskelijakunta järjestää vuosittain useita tapahtumia, kuten legendaariset Keltanokkabileet, tuttavallisimmin KNB:n. Kaikki opiskelijakunnan tapahtumat ovat alennettuun hintaan jäsenille.",
              },
              {
                title: "OPKU+",
                content:
                  "OPKU+ opiskelijakuntiin kuuluvat Metka, Helga, Laureamko, HUMAKO, O'Diako sekä JAMKO. Kolme ensin mainittua toimii pääkaupunkiseudulla, kaksi seuraavaa toimivat usealla paikkakunnalla ja JAMKO toimii Jyväskylässä. Opiskelijakunnan jäsenet ovat oikeutettuja OPKU+ jäsenille tarkoitettuihin tuote sekä tapahtuma-alennuksiin.",
              },
              {
                title: "Tuotealennukset",
                content:
                  "Opiskelijakunnan jäsenenä saat alennuksia kaikista TUO Loungen tuotteista ja Loungessa myytävistä Turku AMK:n brändituotteista.",
              },
              {
                title: "Asiantuntijat tukenasi",
                content:
                  "TUOn asiantuntijat sekä häirintäyhdyshenkilöt ovat myös jäseniemme käytössä opiskeluun liittyvien haasteiden ratkaisemiseksi.",
              },
            ],
          }),
          block("split_section", {
            reverse: true,
            media_width: "third",
            surface: "default",
            media_mode: "carousel",
            checklist_items: [
              {
                text: "Jäsenenä saat käyttöösi digitaalisen jäsenkortin heti Kide.appin lompakkoon kohtaan Jäsenyydet. Täältä näet myös jäsenyytesi voimassaoloajan helposti.",
              },
              {
                text: "Jäsenkortin voit päivittää viralliseksi opiskelijakortiksi Kide.appin lompakon kautta. Tämä virallinen opiskelijakortti oikeuttaa julkisen liikenteen alennuksiin (VR, Matkahuolto, Föli), Kelan ateriatukeen (päätoimiset opiskelijat) sekä TUOn alueellisiin etuihin Turussa ja Salossa ja useisiin valtakunnallisiin alennuksiin.",
              },
              {
                text: "Saat merkittäviä alennuksia kaikista TUOn tapahtumista ja voit ostaa TUO Loungen tuotteita edullisempaan jäsenhintaan. Lisäksi olet oikeutettu vaihtuviin, vain jäsenillemme tarkoitettuihin etuihin.",
              },
              {
                text: "TUO auttaa ja tukee läpi opintojesi – opiskelijakunta voi auttaa, jos esimerkiksi kohtaat korkeakouluyhteisössä kiusaamista tai häirintää tai jos kurssiarvosanasi ovat myöhässä. TUOn jäsenenä varmistat, että saat apua silloin, kun sitä tarvitset.",
              },
              {
                text: "TUOn jäsentiedotteesta saat ensimmäisenä tiedon tulevista tapahtumista ja opiskelijaelämään liittyvistä uutisista.",
              },
              {
                text: "Jäsenenä voit vaikuttaa opiskelijakunnan, Turun AMK:n ja Turun alueen asioihin. Saat äänioikeuden TUOn edustajistovaaleissa ja voit asettua itse ehdolle. 21-paikkainen edustajisto on TUOn ylintä päätösvaltaa käyttävä elin.",
              },
            ],
            carousel_slides: [
              {
                image_url: "https://opiskelijakunta.net/wp-content/uploads/2026/03/TS-logo.jpg",
                alt: "Turun Sanomat",
              },
              {
                image_url: "https://opiskelijakunta.net/wp-content/uploads/2024/01/2_33.png",
                alt: "Panda Turva",
              },
              {
                image_url:
                  "https://opiskelijakunta.net/wp-content/uploads/2023/02/Nimeton-suunn.malli-16-min.jpg",
                alt: "Viking Line",
              },
            ],
          }),
          block("split_section", {
            section_id: "ehdot",
            title: "Jäsenyyden ehdot",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-7-min.jpg",
            image_alt: "Jäsenyyden ehdot",
            body: [
              ptBlock([
                {
                  text: "Opiskelijakunta TUOn jäsenistä ja jäsenyyden ehdoista on säädetty Turun ammattikorkeakoulun opiskelijakunta - TUOn säännöissä, jotka löytyvät ",
                  em: true,
                },
                {
                  text: "materiaalipankista",
                  href: "https://drive.google.com/drive/folders/1SEF2-BdoH69qyV8FtQBjdjrWZJWuvBKM?usp=sharing",
                  blank: true,
                  em: true,
                },
                { text: ".", em: true },
              ]),
              ptBlock(
                "Opiskelijakunta TUOn jäseniksi voivat liittyä Turun ammattikorkeakoulussa tutkintoon johtavassa koulutuksessa opiskelevat läsnäoleviksi ilmoittautuneet opiskelijat. Opiskelijakunnan jäseniksi voivat liittyä myös seuraavat Turun ammattikorkeakoulun opiskelijat: tutkintotavoitteisessa koulutuksessa opiskelevat vaihto-opiskelijat, polkuopiskelijat (ns. vihreä opiskelijakortti), korkeakouludiplomia suorittavat opiskelijat (ns. vihreä opiskelijakortti) sekä erillisellä opinto-oikeudella opiskelevat opiskelijat (ns. vihreä opiskelijakortti).",
              ),
            ],
          }),
          block("accordion_section", {
            columns: "2",
            width: "default",
            group_name: "ehdot",
            items: [
              {
                title: "HAKA-tunnistautuminen",
                content:
                  "Jäsenet hyväksytään opiskelijakunnan hallituksen toimesta ehdollisesti jäseniksi siihen saakka kunnes opiskelija on tehnyt HAKA-tunnistautumisen.\n\nOpiskelijakuntaan voivat kuulua varsinaisina jäseninä ammattikorkeakoulun tutkintoon johtavassa koulutuksessa olevat opiskelijat. Opiskelijakunta voi hyväksyä varsinaisiksi jäsenikseen myös muita ammattikorkeakoulun opiskelijoita. Opiskelijakunnan jäsenen on oltava läsnäoleva opiskelija. Jäsenet hyväksytään opiskelijakunnan hallituksen toimesta ehdollisesti jäseniksi siihen saakka kunnes opiskelija on tehnyt HAKA-tunnistautumisen.\n\nSyksyisin:\nHAKA-tunnistautumisen takarajana sama päivä, jolloin vahvistetaan äänioikeudelliset jäsenet opiskelijakunnan edustajistovaaleihin. Kyseinen päivä ilmoitetaan opiskelijakunnan sosiaalisen median kanavissa sekä kotisivuilla viimeistään kuukautta ennen kyseistä päivämäärää. Tämän päivän jälkeen opiskelijalla on vielä mahdollisuus tehdä tunnistautuminen ilman äänioikeuden saamista vaaleihin joukukuun ensimmäiseen päivään saakka. Joulukuun toisena päivänä kaikki ei HAKA-tunnistautumista tehneet jäsenet poistetaan rekisteristä ja rahoja ei palauteta.\n\nKeväisin:\nHAKA-tunnistautumisen takarajan päivä ilmoitetaan opiskelijakunnan sosiaalisessa mediassa ja kotisivuilla kolmesti ennen määräaikaa kerran kuukaudessa. Ensimmäinen ilmoitus tehdään joulukuussa ensimmäisen kerran. Takaraja koskee ennen vuotta 2025 ostettuja jäsenyyksiä. Takarajan jälkeen ei HAKA-tunnistautuneet jäsenet poistetaan rekisteristä ja rahoja ei palauteta opiskelijalle.",
              },
              {
                title: "Opiskelijakunnan jäsenyydestä eroaminen",
                content:
                  "Opiskelijakunnan jäsenyydestä voi erota ilmoittamalla siitä opiskelijakunnalle ja täyttämällä Jäsenyydestä eroaminen -lomakkeen. Lomake löytyy nettisivujen materiaalipankista.\n\nJäsenmaksua ei palauteta, mikäli jäsenyyden ehdot edelleen täyttyvät: käyttämätön jäsenmaksu voidaan palauttaa vain silloin, mikäli opiskelija on eronnut Turun ammattikorkeakoulusta tai valmistunut. Opiskelijakunta perii kaikista maksupalautuksista kymmenen euron käsittelymaksun.\n\nJäsenmaksupalautus lasketaan kunkin vuoden jäsenmaksujen ja muiden kulujen mukaisesti. Syksystä 2023 pienin palautettava jäsenmaksu tulee vastaamaan suurinta mahdollista jäsenmaksun määrää (90€).\n\nOpiskelijakunnna jäsenyydestä eroamisesta sekä jäsenmaksun palautuksesta on säädetty Turun ammattikorkeakoulun opiskelijakunta - TUOn Johto- ja hallintosäännössä, joka löytyy nettisivujen materiaalipankista.",
              },
            ],
          }),
        ],
      },
    },

    // 4. Ajankohtaista (/ajankohtaista)
    {
      id: "page:news:fi",
      slug: "ajankohtaista",
      locale: "fi",
      status: "published",
      data: {
        title: "Ajankohtaista",
        page_key: "news",
        description:
          "Opiskelijakunta TUOn ajankohtaiset uutiset, edustajistovaalit, blogi ja tapahtumakalenteri.",
        nav_order: 3,
        show_in_nav: true,
        submenu: [
          { label: "Uutiset ja blogit", href: "#uutiset", external: false },
          { label: "Tapahtumakalenteri", href: "#kalenteri", external: false },
        ],
        layout: [
          block("hero", { title: "Ajankohtaista", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            title: "Edustajistovaalit",
            reverse: true,
            align: "start",
            media_mode: "accordion",
            media_heading: "Löydät ehdokkaat ja heidän vaalinumeronsa listoittain alta.",
            body: ptParagraphs([
              "Turun ammattikorkeakoulun opiskelijakunta - TUO järjestää edustajistovaalit keskiviikkona 5.11.2025. Varsinaisen vaalipäivän lisäksi järjestetään ennakkoäänestys sähköisenä äänestyksenä. Ennakkoäänestyksen ajankohta on 27.10.2025 alkaen klo 00.00 ja päättyy 4.11.2025 klo 23:59.",
              "Vaaleissa valitaan kaksikymmentäyksi (21) jäsentä ja enintään viisitoista (15) varajäsentä opiskelijakunta TUOn edustajistoon. Varsinainen äänestyspäivä on keskiviikko 5.11.2025, äänestyspisteet ovat Turun ammattikorkeakoululla EduCityn, Lemminkäisenkadun, Linnankadun sekä Salon toimipisteissä. Varsinaisen vaalipäivän äänestysaika on klo 10-13.",
              "Vaalikelpoisia ovat kaikki Turun ammattikorkeakoulun opiskelijakunta - TUOn jäsenmaksun maksaneet jäsenet, joiden jäsenmaksu on maksettu sekä HAKA-tunnistautuminen on suoritettu viimeistään 17.10.2025 klo 12.00 mennessä.",
              "Äänestysoikeus on kaikilla Turun ammattikorkeakoulun opiskelijakunta - TUOn jäsenmaksun maksaneilla. Jäsenmaksun tulee olla maksettuna 4.11.2025 klo 23.59 mennessä.",
            ]),
            accordion_items: [
              {
                title: "Tradenomivaikuttajat",
                content:
                  "Listalla on vaalirengas Tekniikan Taitajien kanssa.\n\nListanvetäjä: Kitisak Paanmongkhon\nsähköposti [kitisak.paanmongkhon@gmail.com](mailto:kitisak.paanmongkhon@gmail.com)\n\nEhdokkaat ja heidän vaalinumeronsa:\n2. Saku Boman\n3. Arvi Takala\n4. Kitisak Paanmongkhon\n5. Miska Risku",
              },
              {
                title: "Tekniikan Taitajat",
                content:
                  "Listalla on vaalirengas Tradenomivaikuttajien kanssa.\n\nListanvetäjä: Artturi Lunnas\nsähköposti [a.lunnas93@gmail.com](mailto:a.lunnas93@gmail.com)\n\nEhdokkaat ja heidän vaalinumeronsa:\n6. Sisu Jäntti\n7. Juuso Käkönen\n8. Sara Sandberg\n9. Artturi Lunnas\n10. Eetu Äikäs\n11. Roope Autio\n12. Iuri Gonçalves\n13. Toni Saari",
              },
              {
                title: "Kohtuuden Ystävät",
                content:
                  "Listalla on vaalirengas TUOn Tovereiden kanssa.\n\nListanvetäjä: Petteri Alatalo\nsähköposti [petteri.alatalo@edu.turkuamk.fi](mailto:petteri.alatalo@edu.turkuamk.fi)\n\nEhdokkaat ja heidän vaalinumeronsa:\n14. Aapo Pihlaja\n15. Aino Nousiainen\n16. Oki Hellberg\n17. Joosa Siltanen\n18. Matias Sandberg\n19. Petteri Alatalo\n20. Joni Rothström\n21. Jori Jokinen",
              },
              {
                title: "TUOn Toverit",
                content:
                  "Listalla on vaalirengas Kohtuuden Ystävien kanssa.\n\nListanvetäjä: Olga Hellman\nsähköposti [olga.hellman@edu.turkuamk.fi](mailto:olga.hellman@edu.turkuamk.fi)\n\nEhdokkaat ja heidän vaalinumeronsa:\n22. Alex Luotonen\n23. Samu Saarimäki\n24. Santeri Salonen\n25. Jesse Mäki\n26. Olga Hellman\n27. Johanna Vilén\n28. Amanda Majuri\n29. Mika Kankkunen\n30. Maria Rostedt\n31. Niilo Tähti\n32. Oona Kaarmela\n33. Duy Nguyen\n34. Sampo Kurttila\n35. Aada Uhlgren\n36. Toni Haila\n37. Stiina Yläkoski\n38. Ville Soikkeli\n39. Pyry Tolvanen\n40. Milla Mesiranta",
              },
            ],
          }),
          block("recent_blogs", {
            section_id: "uutiset",
            heading: "Uutiset ja blogit",
            intro: "Täältä löydät uusimpien uutisten lisäksi TUOn blogin sekä tapahtumakalenterin.",
            limit: 3,
            show_cta: true,
            cta_label: "Katso kaikki",
            cta_href: "/blogi",
          }),
          block("split_section", {
            section_id: "kalenteri",
            title: "Tapahtumakalenteri 2025",
            reverse: true,
            media_width: "third",
            media_mode: "carousel",
            body: ptParagraphs(["Opiskelijakunta TUOn vuoden 2025 tapahtumat löydät alta:"]),
            accordion_items: [
              {
                title: "4.9.2025 | KNB & PNB 2025",
                content:
                  "Keltanokkabileet eli KNB saapuu jälleen 4.9.2025! Tänä vuonna teemana on Selviytyjät! Tapahtuma on suunnattu syksyllä aloittaville opiskelijoille, mutta mukaan voi tietysti lähteä kuka vain aloittavanmielinen. Tule mukaan kokemaan aloitustapahtuman, keltanokkavalan, rastikierroksen ja approjen yhdistelmä! Ilta saatetaan päätökseen jatkoilla Fygasissa.\n\nKeltanokkavalansa jo vannoneille on vaihtoehtona myös Punanenäbileet eli PNB! PNB:hen sisältyy TUOppiapprokierros ja jatkot, halutessaan Punanenät voivat osallistua myös Keltanokkien aloitustapahtumaan.\n\nLipunmyynti tapahtuu Kide.appissa, sieltä löydät tarkemman tapahtumainfon!",
              },
            ],
            carousel_slides: [
              {
                image_url:
                  "https://opiskelijakunta.net/wp-content/uploads/2025/09/HAALARIMERKIT-4.jpg",
                alt: "Haalarimerkit",
              },
            ],
          }),
        ],
      },
    },

    // 5. Edunvalvonta (/edunvalvonta)
    {
      id: "page:advocacy:fi",
      slug: "edunvalvonta",
      locale: "fi",
      status: "published",
      data: {
        title: "Edunvalvonta",
        page_key: "advocacy",
        description:
          "Opiskelijoiden edunvalvonta, häirintäyhdyshenkilöt, opiskelijaedustajat, aktiivit ja johtoryhmävastaavat.",
        nav_order: 4,
        show_in_nav: true,
        submenu: [
          { label: "Edunvalvonta", href: "#edunvalvonta", external: false },
          { label: "Häirintäyhdyshenkilö", href: "#hairinta", external: false },
          { label: "Opiskelijaedustajat", href: "#edustajat", external: false },
          { label: "Aktiivit", href: "#aktiivit", external: false },
          { label: "Johtoryhmävastaavat", href: "#johtoryhma", external: false },
        ],
        layout: [
          block("hero", { title: "Edunvalvonta", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "edunvalvonta",
            title: "Ratkaistaan ongelmat yhdessä",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-5-min.jpg",
            image_alt: "Edunvalvonta",
            body: [
              ...ptParagraphs([
                "Turun ammattikorkeakoulun opiskelijakunta – TUOn tarkoitus on valvoa opiskelijoiden etua ja tuoda opiskelijoiden ääni kuuluviin ammattikorkeakoulussa ja kaupunkien päätöksenteossa – Salossa ja Turussa. TUO on uskonnollisesti ja poliittisesti sitoutumaton sekä ammattiyhdistyksistä riippumaton.",
                "Voit kääntyä TUOn puoleen aina, kun sinulla on opintoihin liittyvä ongelma tai kysymys. Opiskelijakunnan vaikuttamisen asiantuntija voi esimerkiksi olla mukana selvittämässä ristiriitatilanteita, parantamassa koulutuksen laatua koulutusohjelmassa sekä toimia opiskelijoiden ja koulun henkilöstön välisenä viestinviejänä. Vaikuttamisen asiantuntijat käsittelevät luottamuksellisesti yhteydenotot.",
              ]),
              ptBlock([
                "Ota yhteyttä sähköpostitse ",
                {
                  text: "edunvalvonta@opiskelijakunta.net",
                  href: "mailto:edunvalvonta@opiskelijakunta.net",
                },
                ".",
              ]),
            ],
          }),
          block("stat_panel", {
            items: [
              { value: "20+", label: "Yhteydenottoja vuodessa" },
              { value: "15+", label: "Häirintäilmoituksia vuodessa" },
              { value: "5+", label: "Kannanotot ja lausunnot vuodessa" },
            ],
          }),
          block("split_section", {
            section_id: "hairinta",
            title: "Häirintäyhdyshenkilö",
            reverse: true,
            media_mode: "people",
            people_group: "hairintayhdyshenkilo",
            body: [
              ...ptParagraphs([
                "Häirintä on toimintaa, jonka häiritty kokee jollakin tavalla epämiellyttäväksi. Se voi olla yhteydessä häirityn etnisyyteen, seksuaalisuuteen, varallisuuteen, uskontoon, fyysisiin ominaisuuksiin tai sukupuoleen. Häirinnän piiriin luetaan myös korkeakoulukiusaaminen ja syrjintä.",
                "Jokaisella opiskelijalla on oikeus tasa-arvoiseen kohteluun ja fyysiseen sekä psyykkiseen koskemattomuuteen korkeakoulussa. Yhdenvertaisuuslain nojalla opiskelijoita ei saa erotella toisistaan heidän ominaisuuksiinsa perustuen. Sukupuolten välisestä tasa-arvosta säätävän lain tulee puolestaan taata sukupuolten välinen tasa-arvo myös opiskeluissa. Sukupuolten moninaisuus tulee tunnistaa ja tunnustaa korkeakouluyhteisössä.",
              ]),
              ptBlock("Ota yhteyttä", { style: "h3" }),
              ptBlock(
                "Voit ottaa TUOn häirintäyhdyshenkilöön yhteyttä, mikäli tarvitset puolueettoman kuulijan huolillesi. Häirintäyhdyshenkilöt antavat myös tukea häirintä- tai yhdenvertaisuusasioiden eteenpäin viemiseen. Kaikki keskustelut ovat luottamuksellisia eikä niistä tehdä muistiinpanoja. Ainoan poikkeuksen muodostavat tilanteet, joissa opiskelijaan itseensä tai muuhun korkeakouluyhteisöön kohdistuu väkivallan uhka.",
              ),
              ptBlock([
                "Voit ottaa yhteyttä häirintäyhdyshenkilöihin ",
                {
                  text: "lomakkeen kautta",
                  href: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=hrwyq_ISOEuyYsV3WYLiQeSDfQ7wFmlOh7GmSyEnwitUMlFJVFFCQVo5UUI3S0tGUENPR0Y5QjBPTi4u",
                  blank: true,
                },
                " tai sähköpostitse.",
              ]),
            ],
          }),
          block("split_section", {
            section_id: "edustajat",
            title: "Opiskelijaedustajat",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-9-min.jpg",
            image_alt: "Opiskelijaedustajat",
            body: ptParagraphs([
              "Opiskelijakunta TUO valitsee vuosittain opiskelijaedustajia erilaisiin tärkeisiin vaikuttamistehtäviin niin korkeakoulun sisällä kuin sen ulkopuolelle. Nämä opiskelijayhteisön supersankarit vievät jokaisen Turku AMK:n opiskelijan näkemyksiä päättäviin pöytiin, joissa opiskelijoiden asioista tehdään päätöksiä. Opiskelijaedustajan yksi tärkeimmistä tehtävistä on tietää, mitä ns. käytävillä puhutaan ja mihin tuli puuttua, jotta kaikilla olisi hyvä opiskella sekä olla korkeakoulu yhteisössä. Tätä työtä ei tietenkään tarvitse tehdä yksin vaan TUOn henkilöstö on aina tukena sekä apuna aina kun tarvetta on. Olisitko sinä seuraava opiskelijaedustaja, opiskelijoiden supersankari?",
            ]),
          }),
          block("accordion_section", {
            columns: "3",
            width: "default",
            items: [
              {
                title: "Turku AMK:n sisäiset",
                content:
                  "**Tutkintolautakunta**\nMarko Grönlund\n\n**Opintoasioiden lautakunta**\nJuulia Santanen\nVara: Marko Grönlund\n\n**Turun ammattikorkeakoulun OY:n hallitus**\nOpiskelijaedustaja Cia Lehtola\nTurun AMK Oy:n hallitus\n[cia.lehtola@edu.turkuamk.fi](mailto:cia.lehtola@edu.turkuamk.fi)",
              },
              {
                title: "Turku AMK:n ulkopuoliset",
                content:
                  "**Turun Ylioppilaskyläsäätiön hallitus**\nRoosa Koli\n\n**Maakunnan yhteistyöryhmä (MYR)***\nToni Saari\n\n* Varsinainen edustaja valitaan TUOsta joka toinen vuosi",
              },
              {
                title: "YTHS",
                content: "**YTHS valtuuskunnan jäsen**\nMarko Grönlund",
              },
            ],
          }),
          block("split_section", {
            section_id: "aktiivit",
            title: "TUOn Aktiivit",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-8-min.jpg",
            image_alt: "TUOn Aktiivit",
            body: [
              ptBlock([
                "TUOn aktiivina pääset ideoimaan ja järjestämään vapaa-ajan toimintaa yhdessä TUOn hallituksen jäsenten kanssa. Opiskelijakunnalla on vakiintunut tapahtumien kirjo, mutta myös uusia ja raikkaita ideoita kaivataan! Aktiivitoimintaan voit osallistua omalla haluamallasi panoksella. Jos haluat mukaan, heitä sähköpostilla ",
                { text: "tuo@opiskelijakunta.net", strong: true },
                " ja liity ",
                {
                  text: "TUO-yhteisön WhatsApp-ryhmään.",
                  href: "https://chat.whatsapp.com/EWKs4FqlalK9txTomM4L5Z",
                  blank: true,
                },
              ]),
            ],
          }),
          block("split_section", {
            section_id: "johtoryhma",
            title: "Johtoryhmävastaavat",
            reverse: false,
            media_mode: "accordion",
            accordion_group: "jory",
            body: ptParagraphs([
              "Johtoryhmävastaavat toimivat sanansaattajina oman sektorinsa opiskelijoiden ja henkilöstön välillä. Vastaavan yksi tärkeimmistä tehtävistä on kuunnella käytäviltä kuuluvia haasteita koulutukseen liittyen tai muuhun toimintaan ja kerätä niin ylös, jotta niitä voi kokouksissa nostaa käsiteltäväksi.",
              "Sektorin sisällä on kuukausittainen tapaaminen yhdessä koulun edustajan ja johtoryhmävastaavien kanssa, tämän lisäksi vastaavat pääsevät osallistumaan sektorinsa johtoryhmän tapaamisiin kaksi kertaa vuodessa.",
              "Opiskelijakunta kouluttaa kaikki johtoryhmävastaavat sekä tukee ja auttaa heitä toiminnassa koko vuoden. Muutetaan asioita yhdessä!",
            ]),
            accordion_items: [
              {
                title: "Tekniikka ja liiketoiminta",
                content:
                  "- Degree programme in International Business (1 paikka): Enrique Romero Valderrama\n- Degree programme in Information and Communications Technology (1 paikka): Artturi Lunnas\n- Liiketalous, Turku (1 paikka): Henna Kääntö\n- Myyntityö (1 paikka): Paikka auki!\n- Liiketoiminnan logistiikka (1 paikka): Tony Paldan\n- Tietojenkäsittely (1 paikka): Iitu Kuusrainen\n- Tieto- ja viestintätekniikka (1 paikka): Sara Sandberg\n- Ajoneuvo- ja kuljetustekniikka (1 paikka): Roope Autio\n- Energia- ja ympäristötekniikka (1 paikka): Oona Kaarmela\n- Konetekniikka (1 paikka): Petteri Alatalo\n- Sähkö- ja automaatiotekniikka (1 paikka): Eetu Pärssinen\n- Prosessi- ja materiaalitekniikka (1 paikka): Linda Aholainen\n- Rakennus- ja yhdyskuntatekniikka (1 paikka): Paikka auki!\n- Tuotantotalous (1 paikka): Tuomas Mäkelä\n- Rakennus- ja yhdyskuntatekniikka, rakennusmestari (1 paikka): Josefina Satto\n- Finassipalvelut (1 paikka): Henri Tran\n- Rakennusarkkitehti (1 paikka): Mio Luukkonen\n- Taloushallinto (1 paikka): Miska Risku\n- Matkailu ja wellness liiketoimintana (1 paikka): Juulia Tuomenharju\n\nLaita viestiä avoimista paikoista [edunvalvonta@opiskelijakunta.net](mailto:edunvalvonta@opiskelijakunta.net), niin sinusta voi tulla seuraava opiskelijoiden supersankari!",
              },
              {
                title: "Terveys ja hyvinvointi",
                content:
                  "- Hammasteknikko / Suuhygienisti (1 paikka): Paikka auki!\n- Bioanalyytikko / Röntgenhoitaja (1 paikka): Paikka auki!\n- Fysioterapeutti / Toimintaterapeutti (1 paikka): Paikka auki!\n- Sosiaalikasvatus (1 paikka): Rosa Hynynen\n- Terveydenhoitaja / Kätilö / Ensihoitaja (1 paikka): Paikka auki!\n- Sairaanhoitaja, Turku & Salo (2 paikkaa): Jesse Mäki, yksi paikka auki!\n- Master School (1 paikka): Paikka auki!\n\nLaita viestiä avoimista paikoista [edunvalvonta@opiskelijakunta.net](mailto:edunvalvonta@opiskelijakunta.net), niin sinusta voi tulla seuraava opiskelijoiden supersankari!",
              },
              {
                title: "Taideakatemia",
                content:
                  "- Kuvataide (kuvataide 1 paikka, valokuva 1 paikka, animaatio 1 paikka): yhteensä 3 paikkaa: Paikka auki!\n- Media-ala (elokuva 1 paikka, journalismi 1 paikka, mainonnan suunnittelu 1 paikka, tuotanto ja projektihallinta 1 paikka): yhteensä 4 paikkaa: Santeri Rautiainen, kolme paikkaa auki!\n- Esittävät taiteet (musiikki 1 paikka, tanssi 1 paikka, sirkus 1 paikka, teatteri 1 paikka): yhteensä 4 paikkaa: Jasmin Anttila, kolme paikkaa auki!\n\nLaita viestiä avoimista paikoista [edunvalvonta@opiskelijakunta.net](mailto:edunvalvonta@opiskelijakunta.net), niin sinusta voi tulla seuraava opiskelijoiden supersankari!",
              },
            ],
          }),
        ],
      },
    },

    // 6. Palvelut (/palvelut)
    {
      id: "page:services:fi",
      slug: "palvelut",
      locale: "fi",
      status: "published",
      data: {
        title: "Palvelut",
        page_key: "services",
        description:
          "TUO Lounge, opiskelijatapahtumat, lainauspalvelu sekä maksuton oikeusapu ja neuvonta.",
        nav_order: 5,
        show_in_nav: true,
        submenu: [
          { label: "Tuo Lounge", href: "#olohuone", external: false },
          { label: "Tapahtumat", href: "#tapahtumat", external: false },
          { label: "Lainaus", href: "#lainaus", external: false },
          { label: "Oikeusapu", href: "#oikeusapu", external: false },
        ],
        layout: [
          block("hero", { title: "Palvelut", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "olohuone",
            title: "Tuo Lounge",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-4-min.jpg",
            image_alt: "TUO Lounge",
            cta_label: "Aukioloajat",
            cta_href: "/yhteystiedot/#lounge",
            cta_external: false,
            body: [
              ptBlock(
                "Löydät TUO Loungen EduCityn toisesta kerroksesta 2069 Kahvio -tilasta. Loungeen voit tulla esimerkiksi luentojen välissä tai ruokatauolla pelaamaan biljardia, juomaan rauhassa kupin kuumaa tai vaikka haastamaan kaverin änärissä. TUO Loungesta löydät myös opiskelijakunnan henkilöstöä, jotka auttavat esimerkiksi opiskelun ongelmatilanteisiin ja jäsenyyteen liittyvissä asioissa.",
              ),
              ptBlock([
                "TUO Loungesta voit ostaa erilaisia TUOlaiselle sopivia TUOtteita, kuten haalarimerkkejä, shottilaseja ja juomapulloja. Voit myös ostaa Turku AMK hupparin, collegen tai t-paidan Loungesta. Turku AMK brändituotteet myös myynnissä ",
                { text: "verkkokaupasta", href: "https://go.innoflame.fi/goshop/TUO", blank: true },
                ".",
              ]),
              ptBlock(
                "TUO Loungessa kannattaa tulla piipahtamaan, voit yllättyä erilaisista alennuksista sekä kampanjoista!",
              ),
            ],
          }),
          block("split_section", {
            section_id: "tapahtumat",
            title: "Tapahtumat",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-6-min.jpg",
            image_alt: "TUOn tapahtumat",
            cta_label: "Katso tapahtumakalenteri",
            cta_href: "/ajankohtaista/#kalenteri",
            cta_external: false,
            body: ptParagraphs([
              "Opiskelijakunta TUO järjestää vuosittain lukusia erilaisia opiskelijatapahtumia. Muun muassa legendaariset Keltanokkabileet syksyisin, johon osallistuu yli 1000 opiskelijaa. Keväällä lähdetään esimerkiksi Landerundilla Turun lähikuntiin busseilla.",
              "Opiskelijakunnan jäsenet pääsevät kaikkiin TUOn tapahtumiin alennettuun hintaan. Lisäksi jäseniä pyritään huomioimaan erilaisilla tavoilla tapahtumissa.",
              "TUOn jäsenenä saat myös alennusta OPKU+ tapahtumista useista kaupungeista. Kannattaa siis katsoa mitä tapahtumia esimerkiksi pääkaupunkiseudulta tai Jyväskylästä löytyy.",
              "Tapahtumiin liittyvissä kysymyksissä ota yhteyttä tapahtumat@opiskelijakunta.net",
            ]),
          }),
          block("split_section", {
            section_id: "lainaus",
            title: "Lainauspalvelu",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-121-min.jpg",
            image_alt: "TUOn lainauspalvelu",
            body: ptParagraphs([
              "Opiskelijakunta TUOlta, on mahdollisuus opiskelijoiden lainata erilaisia tarvikkeita esim. illan viettoihin tai opiskelijaelämän tilanteisiin. Lainattavana on esimerkiksi lauta- ja ulkopelejä, termareita, kahvinkeitin, vedenkeitin ja vaikka mitä muuta.",
              "Voit tiedustella lainattavia tarvikkeita osoitteesta tuo@opiskelijakunta.net. Lainattavat tarvikkeet noudetaan TUO Loungesta ja palautetaan sinne. Voit myös vinkata meille uusia lainattavia tuotteita samaan osoitteeseen.",
            ]),
          }),
          block("split_section", {
            section_id: "oikeusapu",
            title: "Oikeusapu ja neuvonta",
            reverse: true,
            media_mode: "accordion",
            body: ptParagraphs([
              "Mietityttääkö sinua jokin oikeudellinen ongelma, esimerkiksi vuokra- tai työsuhteen solmimisen tai irtisanomisen suhteen? Pohditko perintöön tai avo- tai avioliittoon liittyviä oikeudellisia asioita? Onko sinulla riitaa jostain laskusta? Mietitkö yrityksen perustamiseen tai kenties ainejärjestöjen yhdistyssääntöihin liittyviä kysymyksiä? Askarruttaako sinua jokin muu oikeudellinen ongelma?",
              "Turun yliopiston oikeustieteellisen tiedekunnan ainejärjestö Lex ry:n ylläpitämä oikeusapujaosto tarjoaa maksutonta lakineuvontaa kaikille Turun yliopiston ylioppilaskunnan, Åbo Akademis Studentkårin sekä opiskelijakunta TUOn jäsenille ympäri vuoden. Oikeusapujaosto tarjoaa apua nyt myös rikosasioissa.",
              "Oikeusapujaosto koostuu oikeustieteen opiskelijoista. Oikeusapujaosto on sitoutunut auttamaan kaikkia opiskelijoita parhaalla mahdollisella tavalla – parhaan kykynsä ja ammattitaitonsa mukaan.",
            ]),
            accordion_items: [
              {
                title: "Kuinka Jaostoon voi ottaa yhteyttä",
                content:
                  "• Tulemalla päivystysaikana paikan päälle (Rehtorinpellonkatu 4 A)\n\n• Soittamalla päivystysaikana numeroon +358 45 843 3428, tai\n\n• Lähettämällä sähköpostia osoitteeseen: tyy-oikeusapu@utu.fi.",
              },
              {
                title: "Mitä tulee ilmoittaa?",
                content:
                  "Kaikki tapaukset ja asiakastiedot ovat luottamuksellisia. Ottaessasi yhteyttä jaostoon, listaa ylös asiasi tiedot mahdollisimman yksityiskohtaisesti: mitä tarkalleen on tapahtunut ja milloin ja mikä asiassa mietityttää. Huomaathan myös, ettei oikeusapujaosto anna rikos- tai vero-oikeudellista neuvontaa eikä laadi asiakirjoja edes välillisesti.",
              },
              {
                title: "Missä jaosto päivystää?",
                content:
                  "Jaosto päivystää TYYn toimiston viereisessä kokoustila Virtasessa aina keskiviikkoisin klo 18-20. Jaosto palvelee suomen, ruotsin ja englannin kielellä. Jaosto jää lomalle 17.12. päivän päivystyksen jälkeen.",
              },
              {
                title: "Miten saan palvelun käyttööni?",
                content:
                  "Varauduthan todistamaan opiskelijaoikeutesi esimerkiksi opiskelijakortilla tai lähettämällä sähköpostiviestisi koulun sähköpostistasi, jotta oikeutesi palveluun voidaan varmentaa.",
              },
            ],
          }),
        ],
      },
    },

    // 7. Yhteystiedot (/yhteystiedot)
    {
      id: "page:contact:fi",
      slug: "yhteystiedot",
      locale: "fi",
      status: "published",
      data: {
        title: "Yhteystiedot",
        page_key: "contact",
        description:
          "Opiskelijakunta TUOn yhteystiedot, TUO Loungen aukioloajat, toimisto, laskutustiedot ja palautelomake.",
        nav_order: 6,
        show_in_nav: true,
        submenu: [
          { label: "Tuo Lounge", href: "#lounge", external: false },
          { label: "Toimisto", href: "#toimisto", external: false },
          { label: "Laskutustiedot", href: "#laskutus", external: false },
          { label: "Meidän yhteystiedot", href: "#henkilosto", external: false },
          { label: "Anna palautetta", href: "#palaute", external: false },
        ],
        layout: [
          block("hero", { title: "Yhteystiedot", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "lounge",
            title: "TUO Lounge",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-3-min.jpg",
            image_alt: "TUO Lounge",
            body: [
              ...ptParagraphs([
                "Opiskelijakunta TUOn TUO Loungen löydät EduCityn 2. kerroksesta 2069 Kahvio -tilasta!",
                "TUO Loungeen voit tulla pelaamaan vaikka pleikkaria kiireisen päivän keskellä kavereiden kanssa tai ostamaan KampusKaupan tuotteita. TUO Loungesta saat myös lainattua pelivälineet esimerkiksi biljardiin ja pöytäfutikseen. TUO Loungesta saat myös apua jäsenyyteen liittyvissä asioissa, kuten opiskelijakortin käyttöönotosta.",
                "TUO Lounge on auki lähtökohtaisesti viikon jokaisena arkipäivänä:",
                "Ma klo 10-15\nTi klo 10-15\nKe klo 10-15\nTo klo 10-15\nPe klo 10-15",
              ]),
              ptBlock([
                "Julkaisemme joka viikko tarkat aukioloajat erikseen ",
                {
                  text: "Instagramissamme",
                  href: "https://www.instagram.com/opiskelijakunta_tuo/?hl=fi",
                  blank: true,
                },
                "!",
              ]),
            ],
          }),
          block("contact_embed", {
            left_id: "toimisto",
            left_title: "Toimisto",
            left_body: [
              ptBlock(
                "Turun ammattikorkeakoulun opiskelijakunta - TUO\nJoukahaisenkatu 7\n20520 Turku",
              ),
              ptBlock([
                { text: "TUO Lounge:", strong: true },
                "\nEduCityn 2. kerros 2069 Kahvio -tila",
              ]),
              ptBlock([
                { text: "S-posti: ", strong: true },
                {
                  text: "tuo@opiskelijakunta.net",
                  href: "mailto:tuo@opiskelijakunta.net",
                  strong: true,
                },
                "\n",
                { text: "Vastaamme sähköposteihin arkisin vuorokauden kuluessa.", em: true },
              ]),
            ],
            right_id: "laskutus",
            right_title: "Laskutusosoite",
            right_body: [
              ptBlock([{ text: "Y-tunnus: ", strong: true }, "2045784-1"]),
              ptBlock([
                { text: "Verkkolaskuosoite:", strong: true },
                "\nOVT-tunnus: 003720457841\nOperaattori: BasWare, BAWCFI22",
              ]),
              ptBlock("Opiskelijakunta ottaa laskuja vastaan ainoastaan verkkolaskutuksen kautta."),
            ],
            show_feedback_form: false,
            show_map: false,
          }),
          block("rich_text_section", {
            section_id: "henkilosto",
            title: "Meidän yhteystiedot",
            width: "default",
            surface: "elevated",
            padding: "md",
            centered: true,
            body: [
              ptBlock([
                "Kaikki toimijat voit tavoittaa osoitteesta ",
                { text: "tuo@opiskelijakunta.net", href: "mailto:tuo@opiskelijakunta.net" },
                ". Tarkemmat yhteystiedot löydät painikkeiden kautta.",
              ]),
            ],
            buttons: [
              { label: "Hallitus", href: "/opiskelijakunta/#hallitus", external: false },
              { label: "Henkilöstö", href: "/opiskelijakunta/#henkilokunta", external: false },
              { label: "Edustajisto", href: "/opiskelijakunta/#edustajisto", external: false },
            ],
          }),
          block("contact_embed", {
            show_feedback_form: true,
            feedback_id: "palaute",
            feedback_title: "Anna palautetta",
            feedback_action: "https://opiskelijakunta.net/yhteystiedot/",
            show_map: false,
          }),
        ],
      },
    },

    // 8. UKK (/ukk)
    {
      id: "page:faq:fi",
      slug: "ukk",
      locale: "fi",
      status: "published",
      data: {
        title: "UKK",
        page_key: "faq",
        description:
          "Usein kysytyt kysymykset opiskelijakunta TUOn tapahtumalipuista, haalarimerkeistä ja jäsenyydestä.",
        nav_order: 7,
        show_in_nav: true,
        submenu: [],
        layout: [
          block("hero", { title: "Usein kysytyt kysymykset", variant: "page", overlay: true }),
          block("accordion_section", {
            title: "UKK",
            columns: "1",
            width: "narrow",
            group_name: "ukk",
            items: [
              {
                title: "Myin lippuni, mutta en voi lähettää sitä Kide.appin kautta, mikä avuksi?",
                content:
                  "Mikäli kyseessä on jäsenlippu, lähetä lipun tiedot, oma nimesi sekä ostajan nimi meille sähköpostilla osoitteeseen [tapahtumat@opiskelijakunta.net](mailto:tapahtumat@opiskelijakunta.net). Mikäli lipussa on esimerkiksi ruokavalinta, ostaja ei pysty sitä vaihtamaan. Mikäli kyseessä on ei-jäsenlippu, ilmoita asiasta meille. Lipun uuden ostajan tulee tapahtumapäivänä tulla TUO Loungeen tai muuhun info/ongelmatapaukset -merkittyyn paikkaan, jotta lipun saa käytettyä.\n\nEi-jäsenlippu on suurimmassa osassa tapahtumia mahdollista siirtää toiselle käyttäjälle Kide.appissa, mutta mikäli tämä ei onnistu, ilmoitathan meille osoitteeseen [tapahtumat@opiskelijakunta.net](mailto:tapahtumat@opiskelijakunta.net).",
              },
              {
                title: "Voinko myydä jäsenlippuni ei-jäsenelle?",
                content:
                  "Tottakai! Tällöin ostaja maksaa erotuksen lipunvaihdossa. Lipun ostajan tulee tapahtumapäivänä tulla TUO Loungeen tai muuhun info/ongelmatapaukset -merkittyyn paikkaan, jotta lipun saa käytettyä. Mikäli jäsen ostaa ei-jäsen-lipun, erotusta ei hyvitetä TUOn toimesta.",
              },
              {
                title: "Voiko kaverini käyttää lippuni, jos en itse ehdi lipunvaihtoon?",
                content:
                  "Kyllä voi! Mikäli lippua ei voi lähettää Kide.appin kautta, tarvitsemme sinulta kirjallisen ilmoituksen siitä, että kaverisi saa käyttää lippusi. Ilmoituksen voi lähettää ennakkoon osoitteeseen [tapahtumat@opiskelijakunta.net](mailto:tapahtumat@opiskelijakunta.net). Vaihtoehtoisesti kaverisi voi ottaa sinut puheluyhteydellä lipunvaihtoon, jossa meidän on kuultava sinun antavan kaverillesi luvan lunastaa lippusi.",
              },
              {
                title: "Voinko hakea lippuni vielä lipunvaihdon jälkeen?",
                content:
                  "Tavallisesti et, mutta esimerkiksi approtapahtumissa saattaa olla poikkeuksia. Jatkorannekkeita pystyy tavallisesti noutamaan vielä kartanvaihdosta. Landerundilla lipunvaihtoajasta ei jousteta. Ajantasaisimman tiedon saat Instagramistamme [@opiskelijakunta_tuo](https://www.instagram.com/opiskelijakunta_tuo/).",
              },
              {
                title: "Hukkasin merkkini, saanko uuden? En ehtinyt hakemaan merkkiäni, mitä teen?",
                content:
                  "Opiskelijakunta TUO pyrkii tilaamaan merkkejä lipunmyyntimäärän mukaan. Merkkejä saa siis vain yhden per lippu. Mikäli et ehtinyt hakemaan merkkiä, voimme järjestää erillisen noutoajan tapahtumaa seuraavalla viikolla TUO Loungeen.",
              },
              {
                title: "Hukkasin approkarttani, saanko uuden?",
                content:
                  "Approlippuun sisältyy yksi kartta. Mikäli kartta katoaa tai hajoaa, sitä ei korvata.",
              },
              {
                title: "En pääsekään tapahtumaan, johon ostin lipun. Voinko palauttaa lippuni?",
                content:
                  "TUO ei hyvitä käyttämättä jääneitä lippuja eikä ostettua lippua voi palauttaa. Mikäli et pääse tapahtumaan, suosittelemme myymään lipun eteenpäin.",
              },
            ],
          }),
          block("split_section", {
            title: "Jäikö jotain kysyttävää?",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-7-min.jpg",
            image_alt: "Usein kysytyt kysymykset",
            cta_label: "Ota yhteyttä",
            cta_href: "mailto:tuo@opiskelijakunta.net?subject=UKK%20kysymykset",
            cta_external: false,
            body: [
              ptBlock([
                "Jos sinulla on hyviä kysymyksiä tai ideoita, mitä tällä sivulla pitäisi kertoa, voit laittaa niitä tulemaan osoitteeseen ",
                { text: "tuo@opiskelijakunta.net", href: "mailto:tuo@opiskelijakunta.net" },
                ". Laita viestin otsikoksi ”UKK kysymykset”.",
              ]),
            ],
          }),
        ],
      },
    },

    // 9. Tietosuojaseloste (/tietosuojaseloste)
    {
      id: "page:privacy-policy:fi",
      slug: "tietosuojaseloste",
      locale: "fi",
      status: "published",
      data: {
        title: "Tietosuojaseloste",
        page_key: "privacy-policy",
        description: "Turun ammattikorkeakoulun opiskelijakunta TUOn tietosuojaseloste.",
        nav_order: 99,
        show_in_nav: false,
        submenu: [],
        layout: [
          block("rich_text_section", {
            title: "Tietosuojaseloste",
            width: "narrow",
            surface: "none",
            padding: "lg",
            centered: false,
            body: [
              ...ptParagraphs([
                "Opiskelijakunnan toiminta edellyttää henkilötietojen käsittelyä, joka perustuu lakisääteisen velvoitteen täyttämiseen, oikeutettuun etuun, muuhun asialliseen yhteyteen tai rekisteröidyn nimenomaiseen suostumukseen. Henkilötietoja käytetään esimerkiksi jäsenyys- ja asiakassuhteen hoitamiseen sekä kehittämiseen, työ- ja luottamustoimisuhteen vaatimiin toimenpiteisiin, jäsendemokratian toteuttamiseen, tuutoroinnin tai luottamustoiminnan opinnollistamiseen, yhteydenpitoon ja tiedottamiseen sekä tapahtumien järjestämiseen.",
                "Tietoja voidaan käyttää myös yleisen edun mukaisia arkistointitarkoituksia taikka tieteellisiä tai historiallisia tutkimustarkoituksia tai tilastollisia tarkoituksia varten.",
                "Yksityisyys ja tietoturva ovat opiskelijakunnalle tärkeitä arvoja, joihin kiinnitetään erityistä huomiota. Opiskelijakunta noudattaa hyvää tietojenkäsittelytapaa.",
                "Henkilötietoja kerätään pääasiassa rekisteröidyltä itseltään. Lisäksi kerätään verkkosivustoilla käyttäjien päätelaitetta koskevia tietoja evästeiden (”cookies”) ja muiden vastaavien tekniikoiden, kuten analytiikan, avulla. Asiakkuuteen liittyvät CRM-tiedot tulevat opiskelijakuntien yhteisestä verkkokaupasta.",
                "Kerättyjä tietoja luovutetaan oleelliselle tahoille tarvittavissa määrin. Tahon oleellisuus riippuu tilanteesta. Jotta jäsen voi saada käyttöönsä jäsentunnisteen, hänen tietojaan luovutetaan jäsentunnisteen tarjoajalle. Jotta opiskelija voi ostaa jäsenhintaisia tuotteita, hänen tietojaan luovutetaan verkkokaupalle. Jotta tuutori tai luottamustoimija voi saada toiminnasta ansaitsemansa opintopisteet kirjatuksi opintorekisteriin, hänen tietojaan luovutetaan korkeakoululle. Jotta hallinnon opiskelijaedustaja saa kokouskutsut ja voi hoitaa tehtäväänsä, hänen tietonsa luovutetaan taholle, johon hänet on valittu opiskelijaedustajaksi. Jotta opiskelijakunnan työntekijä tai luottamustoimija voi saada palkkansa/palkkionsa, hänen tietojaan luovutetaan palkanlaskijalle. Ja niin edelleen.",
                "Tietoja voidaan luovuttaa viranomaisille kulloinkin voimassa olevan lainsäädännön nojalla.",
                "Yleisen tietosuoja-asetuksen mukaan rekisteröidyllä on oikeus tarkistaa tallennetut tietonsa. Tarkastuspyyntö tulee tehdä kirjallisesti sähköpostitse osoitteeseen tuo@opiskelijakunta.net, jotta pyytäjä on mahdollista identifioida. Pyynnön yhteydessä on kerrottava, mitä tietoja halutaan tarkastaa ja miltä ajanjaksolta. Mikäli pyynnöt ovat ilmeisen perusteettomia tai kohtuuttomia, erityisesti jos niitä esitetään toistuvasti, voidaan periä kohtuullinen maksu tai kieltäytyä suorittamasta pyydettyä toimea.",
                "Opiskelijakunta oikaisee, poistaa tai täydentää rekisterissä olevan, käsittelyn tarkoituksen kannalta virheellisen, tarpeettoman, puutteellisen tai vanhentuneen henkilötiedon oma-aloitteisesti tai rekisteröidyn vaatimuksesta. Tiedon korjaamiseksi rekisteröidyn tulee ottaa yhteyttä osoitteeseen tuo@opiskelijakunta.net. Jäsenrekisterin osalta opiskelija voi myös tarvittaessa muuttaa tietojaan itse jäsensivun kautta.",
                "Lisätietoja henkilötietojen käsittelystä on saatavilla kustakin tietosuojaselosteesta. Tietosuojaan liittyviä kysymyksiä voi myös lähettää osoitteeseen tuo@opiskelijakunta.net",
                "Opiskelijakunta on sitoutunut seuraaviin periaatteisiin henkilötietojen käsittelyssä:",
              ]),
              ...ptList([
                [
                  { text: "Lainmukaisuus, kohtuullisuus, läpinäkyvyys: ", strong: true },
                  "Kaikelle käsittelylle on löydettävissä oikeusperuste ja käsittelystä kerrotaan rekisteröidyille.",
                ],
                [
                  { text: "Käyttötarkoitussidonnaisuus: ", strong: true },
                  "Tietoja käsitellään vain niihin tarkoituksiin, joihin ne on kerätty tai niiden kanssa yhteensopiviin tarkoituksiin.",
                ],
                [
                  { text: "Tietojen minimointi: ", strong: true },
                  "Tietoja kerätään ja käsitellään vain tarvittavissa määrin.",
                ],
                [
                  { text: "Täsmällisyys: ", strong: true },
                  "Virheelliset tiedot oikaistaan, vanhentuneet tiedot päivitetään ja tarpeettomaksi käyneet tiedot tuhotaan asianmukaisella tavalla luottamuksellisesti.",
                ],
                [
                  { text: "Säilytyksen rajoittaminen: ", strong: true },
                  "Tietoja poistetaan, kun niitä ei enää tarkoituksen toteuttamiseen tarvita, ellei niitä yleisen edun mukaisesti arkistoida taikka käytetä tieteellisiin, historiallisiin tai tilastollisiin tarkoituksiin.",
                ],
                [
                  { text: "Tietojen eheys ja luottamuksellisuus: ", strong: true },
                  "Yleisestä tietoturvan tasosta huolehditaan asianmukaisin teknisin ja organisatorisin toimin.",
                ],
              ]),
            ],
          }),
        ],
      },
    },
  ];
}
