/**
 * All 9 English CMS pages with natural, accurate translations linked via translationOf.
 */

import { block, ptBlock, ptList, ptParagraphs } from "./pt-helpers.mjs";

const RULES_PDF = encodeURI(
  "/documents/Turun ammattikorkeakoulun opiskelijakunta – TUO säännöt.pdf",
);
const ADMIN_RULES_PDF = encodeURI(
  "/documents/Turun ammattikorkeakoulun opiskelijakunta - TUO_Johto- ja hallintosäännöt 2027.pdf",
);
const NEW_STUDENT_GUIDE_EN = "/documents/New-students-guide.pdf";

export function buildEnglishPages() {
  return [
    // 1. Home (/en/)
    {
      id: "page:home:en",
      slug: "home",
      locale: "en",
      translationOf: "page:home:fi",
      status: "published",
      data: {
        title: "Student Union of Turku University of Applied Sciences",
        page_key: "home",
        description:
          "Student Union of Turku University of Applied Sciences | TUO – Creating a better student life.",
        nav_order: 0,
        show_in_nav: false,
        submenu: [],
        layout: [
          block("hero", {
            title: "Creating a better student life",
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
                title: "Student Union",
                description: "Building a better student life together",
                cta_label: "Read more",
                cta_href: "/en/student-union",
                cta_external: false,
              },
              {
                icon: "star",
                title: "Join as a member",
                description: "Become part of our community!",
                cta_label: "Read more",
                cta_href: "/en/membership",
                cta_external: false,
              },
              {
                icon: "coffee",
                title: "TUO Lounge",
                description: "Our community meeting place",
                cta_label: "Read more",
                cta_href: "/en/services",
                cta_external: false,
              },
              {
                icon: "shopping-cart",
                title: "Online Shop",
                description: "Join the community from your sofa",
                cta_label: "Read more",
                cta_href:
                  "https://kide.app/community/b7ba5770-37be-47e6-bafa-d0dd10fc520e/products",
                cta_external: true,
              },
            ],
          }),
          block("recent_blogs", {
            limit: 3,
            show_cta: true,
            cta_label: "View all",
            cta_href: "/en/blog",
          }),
          block("instagram_feed", {
            limit: 6,
            title: "Follow us on Instagram",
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
                alt: "Partner associations",
                href: "/en/student-union/#associations",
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

    // 2. Student Union (/en/student-union)
    {
      id: "page:student-union:en",
      slug: "student-union",
      locale: "en",
      translationOf: "page:student-union:fi",
      status: "published",
      data: {
        title: "Student Union",
        page_key: "student-union",
        description:
          "About the Student Union of Turku University of Applied Sciences (TUO) – Board, Staff, Representative Council, and partner associations.",
        nav_order: 1,
        show_in_nav: true,
        submenu: [
          { label: "About us", href: "#about", external: false },
          {
            label: "Material Bank",
            href: "https://drive.google.com/drive/folders/1SEF2-BdoH69qyV8FtQBjdjrWZJWuvBKM?usp=share_link",
            external: true,
          },
          { label: "Board", href: "#board", external: false },
          { label: "Staff", href: "#staff", external: false },
          { label: "Representative Council", href: "#council", external: false },
          { label: "Partner Associations", href: "#associations", external: false },
        ],
        layout: [
          block("hero", {
            title: "Student Union",
            variant: "page",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-9-min.jpg",
            overlay: true,
          }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "about",
            title: "About the Student Union",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-9-min.jpg",
            image_alt: "Student Union TUO",
            cta_label: "New Student's Guide (PDF)",
            cta_href: NEW_STUDENT_GUIDE_EN,
            cta_external: true,
            body: ptParagraphs([
              "The mission of the Student Union of Turku University of Applied Sciences – TUO is to safeguard students' interests and ensure the student voice is heard in university and municipal decision-making in Turku and Salo. TUO is religiously and politically non-aligned and independent of trade unions.",
              "As a member of Student Union TUO, you gain access to a wide range of local and nationwide benefits, including discounted event tickets, partner offers, and personal support and guidance whenever challenges arise during your studies.",
            ]),
          }),
          block("accordion_section", {
            columns: "3",
            width: "default",
            group_name: "rules",
            items: [
              {
                title: "Strategy",
                content:
                  "The Student Union's multi-year strategy sets the direction for all TUO activities and advocacy.\n\nYou can read the strategy document [here](https://drive.google.com/file/d/1kaxYQDjE1ld2hR7-TN2nRncl9Wd2h6R2/view?usp=sharing) (in Finnish).",
              },
              {
                title: "Bylaws",
                content: `The Student Union's bylaws govern how TUO operates, including the roles of the Representative Council and the Board.\n\nRead the official bylaws [here](${RULES_PDF}) (PDF, in Finnish).`,
              },
              {
                title: "Administrative Regulations",
                content: `The Administrative Regulations expand on the bylaws and define TUO's day-to-day practical procedures.\n\nRead the Administrative Regulations [here](${ADMIN_RULES_PDF}) (PDF, in Finnish).`,
              },
            ],
          }),
          block("split_section", {
            section_id: "board",
            title: "Board",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2026/01/FIN-InfoTUOkio-2026-kevat-3.png",
            image_alt: "TUO Board",
            body: ptParagraphs([
              "TUO's Board is elected for one calendar year at a time by our student Representative Council. Leading the Student Union's day-to-day operations, the Board carries out the action plan approved by the Council and represents students both at key decision-making tables and at student events and informal gatherings. Board members work closely with TUO staff to build a better tomorrow for students.",
              "The Board is here for the entire student community. Never hesitate to reach out or stop us in the hallway for a chat — we are here for you.",
            ]),
          }),
          block("people_gallery", { group: "hallitus", contained: true }),
          block("split_section", {
            section_id: "staff",
            title: "Staff",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2024/06/Nimeton-malli-16.png",
            image_alt: "TUO Staff",
            body: ptParagraphs([
              "Daily operations at the Student Union office are run by our staff together with the Board. Staff members support the Board in implementing the action plan approved by the Representative Council, and assist student representatives, council members, and every member of our community.",
              "You can find us at TUO Lounge on campus or reach us by email. Whenever you see us in the corridors, feel free to say hello — we are always happy to support you in any situation.",
            ]),
          }),
          block("people_gallery", { group: "henkilokunta", contained: true }),
          block("split_section", {
            section_id: "council",
            title: "Representative Council",
            reverse: true,
            media_mode: "people",
            people_group: "edustajisto",
            body: ptParagraphs([
              "Student Union TUO is governed by a 21-member Representative Council that convenes at least three times a year. The Council is elected every autumn for a calendar-year term. Every TUO member has the right to both run as a candidate and vote in the Representative Council elections.",
              "The Representative Council approves the annual action plan, budget, annual report, and financial statements, sets the membership fee, and decides on any bylaw amendments. It also elects TUO's Board and student representatives to the Turku UAS Board and the Student Financial Aid Committee.",
              "Parliamentary group chairs facilitate communication between the Council leadership and their respective groups, and may host group meetings to discuss upcoming agenda items.",
              "Under TUO's bylaws, the Chairperson of the Representative Council serves as the Chairperson of the Student Union, and the Executive Director serves as the Secretary of the Council.",
            ]),
          }),
          block("accordion_section", {
            columns: "3",
            width: "default",
            items: [
              {
                title: "Tekniikan Taitajat",
                content:
                  "Full members:\n\nOona Kaarmela\nEetu Pärssinen\nSara Sandberg\nRoope Autio\nAnniina Mattila",
              },
              {
                title: "Tradenomivaikuttajat",
                content:
                  "Full members:\n\nIitu Kuusrainen\nMiska Risku\nHenri Tran\nKitisak Paanmongkhon\nHannah Nurmi\nRoosa Mustonen\nJuulia Tuomenharju\nMinna Lielahti\nElli Nikula",
              },
              {
                title: "TUTA-lista",
                content: "Full members:\n\nPyry Murtoniemi\nTuomas Mäkelä",
              },
              {
                title: "Punavihreälista",
                content: "Full members:\n\nMilla Mesiranta",
              },
              {
                title: "SOTE-lista",
                content: "Full members:\n\nJesse Mäki\nAamu Keinänen",
              },
              {
                title: "Taideakatemia",
                content: "Full members:\n\nHeta Lääkkö\nVeikko Peräkorpi",
              },
            ],
          }),
          block("split_section", {
            section_id: "associations",
            title: "Partner Associations",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-12-min.jpg",
            image_alt: "TUO Partner Associations",
            body: ptParagraphs([
              "Alongside TUO, several field-specific student associations operate at Turku University of Applied Sciences, advocating for students within their own degree programmes in collaboration with TUO.",
              "Student associations may appoint advocacy, educational policy, and social policy officers who represent their field in faculty meetings, collect student feedback, participate in TUO's advocacy meetings, and share updates back with students.",
              "In addition to field-specific student associations, any association with Turku UAS students as members can apply to become a TUO partner association. More details are available in the Partner Association Regulations in our Material Bank.",
            ]),
          }),
          block("partners_gallery", { category: "kumppaniyhdistykset" }),
        ],
      },
    },

    // 3. Membership (/en/membership)
    {
      id: "page:membership:en",
      slug: "membership",
      locale: "en",
      translationOf: "page:membership:fi",
      status: "published",
      data: {
        title: "Membership",
        page_key: "membership",
        description:
          "Join Student Union TUO – digital student card, local and nationwide student discounts, events, and membership terms.",
        nav_order: 2,
        show_in_nav: true,
        submenu: [
          { label: "Join as a member", href: "#join", external: false },
          { label: "Member benefits", href: "#benefits", external: false },
          { label: "Terms of membership", href: "#terms", external: false },
        ],
        layout: [
          block("hero", { title: "Membership", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "join",
            title: "Building a better student community!",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-3-min.jpg",
            image_alt: "Student community",
            cta_label: "Join via Kide.app",
            cta_href: "https://kide.app/en/memberships/32252127-03f1-4d1e-abdf-9755cdd5e849",
            cta_external: true,
            body: [
              ...ptParagraphs([
                "Welcome to building an even stronger student community for all of us. Student Union TUO would be nothing without its members and their ideas for what makes Finland's best student community. We want to build it together — and we need you on board. Are you ready to join?",
                "Members, the Representative Council, the Board, and our staff all work together to shape our community. We are all committed to creating a brighter tomorrow and a thriving student community for everyone.",
                "We are also an active partner in OPKU+, developing new student benefits, services, and events nationwide. We believe student life improves through collaboration — and as a TUO member, you become part of that network too.",
              ]),
              ptBlock([
                "New to Turku UAS? Check out our ",
                { text: "New Student's Guide (PDF)", href: NEW_STUDENT_GUIDE_EN, blank: true },
                " for step-by-step instructions.",
              ]),
            ],
          }),
          block("stat_panel", {
            items: [
              { value: "1600+", label: "Members" },
              { value: "10", label: "Flagship events" },
              { value: "1000+", label: "Discounts & perks" },
              { value: "25+", label: "Discounted partner events" },
            ],
          }),
          block("split_section", {
            section_id: "benefits",
            title: "Member benefits",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-6-min.jpg",
            image_alt: "TUO member benefits",
            body: [
              ...ptParagraphs([
                "TUO membership unlocks great student benefits both locally and across Finland. As a member, you receive rotating member-only offers, discounts on TUO Lounge merchandise such as overall patches and Turku UAS branded apparel, and significant discounts on TUO events.",
                "Through OPKU+, you also receive member pricing on products and events hosted by ASK, Helga, HUMAKO, Laureamko, METKA, JAMKO, and O'Diako. Remember to take advantage of your membership whenever you visit their events!",
                "TUO also offers confidential personal guidance if you encounter difficulties during your studies. Our advocacy specialists and harassment contact persons are here to help, and you have access to free legal advice — for instance, with tenancy agreements.",
              ]),
              ptBlock([
                "Ready to join? Become a TUO member ",
                {
                  text: "here",
                  href: "https://kide.app/en/memberships/32252127-03f1-4d1e-abdf-9755cdd5e849",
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
                title: "Events",
                content:
                  "TUO hosts multiple student events throughout the year, including the legendary freshman party Keltanokkabileet (KNB). All TUO events are available at discounted member prices.",
              },
              {
                title: "OPKU+",
                content:
                  "The OPKU+ network includes Metka, Helga, Laureamko, HUMAKO, O'Diako, and JAMKO — operating across the Helsinki metropolitan area, Jyväskylä, and multiple campuses nationwide. TUO members receive OPKU+ member discounts on products and events.",
              },
              {
                title: "Merchandise discounts",
                content:
                  "As a Student Union member, you enjoy discounts on all TUO Lounge products and Turku UAS branded merchandise sold at the Lounge.",
              },
              {
                title: "Specialists supporting you",
                content:
                  "TUO's advocacy specialists and harassment contact persons are available to help members resolve any study-related or campus challenges.",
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
                text: "As a member, you immediately receive a digital membership card in your Kide.app wallet under Memberships, where you can easily check your validity period.",
              },
              {
                text: "You can upgrade your membership card into an official digital student card in Kide.app. It entitles you to public transport discounts (VR, Matkahuolto, Föli), Kela meal subsidies (for full-time degree students), regional TUO perks in Turku and Salo, and hundreds of national student discounts.",
              },
              {
                text: "You get major discounts on all TUO events and member pricing on TUO Lounge products, plus exclusive rotating member-only deals.",
              },
              {
                text: "TUO supports you throughout your studies — whether you face bullying or harassment in the campus community or delays in course grading, membership ensures you have someone in your corner.",
              },
              {
                text: "Our member newsletter keeps you first in line for upcoming events and student life news.",
              },
              {
                text: "As a member, you can influence TUO, Turku UAS, and student life in the Turku region. You gain the right to vote and run in TUO's Representative Council elections — the 21-seat highest decision-making body of TUO.",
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
            section_id: "terms",
            title: "Terms of membership",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-7-min.jpg",
            image_alt: "Terms of membership",
            body: [
              ptBlock([
                {
                  text: "Membership eligibility and terms are set out in the Student Union TUO Bylaws, available in our ",
                  em: true,
                },
                {
                  text: "Material Bank",
                  href: "https://drive.google.com/drive/folders/1SEF2-BdoH69qyV8FtQBjdjrWZJWuvBKM?usp=sharing",
                  blank: true,
                  em: true,
                },
                { text: ".", em: true },
              ]),
              ptBlock(
                "All enrolled, attending degree students at Turku University of Applied Sciences are eligible to join Student Union TUO. Exchange students enrolled in degree-level studies, Open UAS path students (green student card), higher education diploma students (green student card), and students with separate study rights (green student card) are also eligible to join.",
              ),
            ],
          }),
          block("accordion_section", {
            columns: "2",
            width: "default",
            group_name: "terms",
            items: [
              {
                title: "HAKA authentication",
                content:
                  "New members are conditionally approved by the Student Union Board until they complete HAKA authentication.\n\nTo be a full member of TUO, you must be registered as an attending student at Turku University of Applied Sciences.\n\nAutumn deadline:\nThe HAKA authentication deadline matches the date when the electoral roll for the Representative Council elections is confirmed (announced on TUO's social media and website at least one month in advance). After that date, students may still complete authentication until 1 December without voting rights for that election. On 2 December, unverified memberships are removed from the register without refund.\n\nSpring deadline:\nThe spring HAKA deadline is announced three times (once a month starting in December) on social media and the website. This deadline applies to memberships purchased before 2025; after the deadline, unverified accounts are removed without refund.",
              },
              {
                title: "Resigning from membership",
                content:
                  "You may resign from the Student Union by notifying TUO and completing the Membership Resignation form available in our Material Bank.\n\nMembership fees are not refunded while membership eligibility remains valid. Unused membership fees may only be refunded if a student has withdrawn from Turku UAS or graduated. A €10 administrative processing fee applies to all refunds.\n\nRefund amounts are calculated based on annual membership fees and administrative costs. From autumn 2023 onwards, the minimum fee basis corresponds to the maximum applicable membership fee (€90).\n\nFull rules on resignation and refunds are specified in TUO's Administrative Regulations in the Material Bank.",
              },
            ],
          }),
        ],
      },
    },

    // 4. News (/en/news)
    {
      id: "page:news:en",
      slug: "news",
      locale: "en",
      translationOf: "page:news:fi",
      status: "published",
      data: {
        title: "News",
        page_key: "news",
        description:
          "Latest Student Union TUO news, Representative Council elections, blog posts, and event calendar.",
        nav_order: 3,
        show_in_nav: true,
        submenu: [
          { label: "News & Blog", href: "#news-posts", external: false },
          { label: "Event Calendar", href: "#calendar", external: false },
        ],
        layout: [
          block("hero", { title: "News & Updates", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            title: "Representative Council Elections",
            reverse: true,
            align: "start",
            media_mode: "accordion",
            media_heading: "View the candidates and their ballot numbers by electoral list below.",
            body: ptParagraphs([
              "Student Union TUO holds its Representative Council Elections on Wednesday, 5 November 2025. In addition to the main election day, electronic advance voting runs from 27 October 2025 at 00:00 until 4 November 2025 at 23:59.",
              "Twenty-one (21) full members and up to fifteen (15) deputy members are elected to the TUO Representative Council. On election day (5 November 2025), polling stations are open from 10:00 to 13:00 at Turku UAS campuses: EduCity, Lemminkäisenkatu, Linnankatu, and Salo.",
              "All TUO members whose membership fee has been paid and HAKA authentication completed by 17 October 2025 at 12:00 are eligible to stand as candidates.",
              "All members who have paid their TUO membership fee by 4 November 2025 at 23:59 are eligible to vote.",
            ]),
            accordion_items: [
              {
                title: "Tradenomivaikuttajat",
                content:
                  "Electoral coalition with Tekniikan Taitajat.\n\nList coordinator: Kitisak Paanmongkhon\nEmail: [kitisak.paanmongkhon@gmail.com](mailto:kitisak.paanmongkhon@gmail.com)\n\nCandidates and ballot numbers:\n2. Saku Boman\n3. Arvi Takala\n4. Kitisak Paanmongkhon\n5. Miska Risku",
              },
              {
                title: "Tekniikan Taitajat",
                content:
                  "Electoral coalition with Tradenomivaikuttajat.\n\nList coordinator: Artturi Lunnas\nEmail: [a.lunnas93@gmail.com](mailto:a.lunnas93@gmail.com)\n\nCandidates and ballot numbers:\n6. Sisu Jäntti\n7. Juuso Käkönen\n8. Sara Sandberg\n9. Artturi Lunnas\n10. Eetu Äikäs\n11. Roope Autio\n12. Iuri Gonçalves\n13. Toni Saari",
              },
              {
                title: "Kohtuuden Ystävät",
                content:
                  "Electoral coalition with TUOn Toverit.\n\nList coordinator: Petteri Alatalo\nEmail: [petteri.alatalo@edu.turkuamk.fi](mailto:petteri.alatalo@edu.turkuamk.fi)\n\nCandidates and ballot numbers:\n14. Aapo Pihlaja\n15. Aino Nousiainen\n16. Oki Hellberg\n17. Joosa Siltanen\n18. Matias Sandberg\n19. Petteri Alatalo\n20. Joni Rothström\n21. Jori Jokinen",
              },
              {
                title: "TUOn Toverit",
                content:
                  "Electoral coalition with Kohtuuden Ystävät.\n\nList coordinator: Olga Hellman\nEmail: [olga.hellman@edu.turkuamk.fi](mailto:olga.hellman@edu.turkuamk.fi)\n\nCandidates and ballot numbers:\n22. Alex Luotonen\n23. Samu Saarimäki\n24. Santeri Salonen\n25. Jesse Mäki\n26. Olga Hellman\n27. Johanna Vilén\n28. Amanda Majuri\n29. Mika Kankkunen\n30. Maria Rostedt\n31. Niilo Tähti\n32. Oona Kaarmela\n33. Duy Nguyen\n34. Sampo Kurttila\n35. Aada Uhlgren\n36. Toni Haila\n37. Stiina Yläkoski\n38. Ville Soikkeli\n39. Pyry Tolvanen\n40. Milla Mesiranta",
              },
            ],
          }),
          block("recent_blogs", {
            section_id: "news-posts",
            heading: "News & Blog",
            intro: "Browse the latest TUO news updates, student blog posts, and upcoming events.",
            limit: 3,
            show_cta: true,
            cta_label: "View all",
            cta_href: "/en/blog",
          }),
          block("split_section", {
            section_id: "calendar",
            title: "Event Calendar 2025",
            reverse: true,
            media_width: "third",
            media_mode: "carousel",
            body: ptParagraphs(["Find TUO's upcoming 2025 student events below:"]),
            accordion_items: [
              {
                title: "4 Sep 2025 | KNB & PNB 2025",
                content:
                  "Keltanokkabileet (KNB) returns on 4 September 2025 with the theme Survivors! Designed especially for new autumn students — though anyone young at heart is welcome — the event combines a kickoff gathering, the freshman oath, checkpoint crawl, and appro tour, wrapping up with an afterparty at Fygas.\n\nFor returning students who have already taken the freshman oath, Punanenäbileet (PNB) includes the TUOppi appro tour and afterparty (and you are welcome to join the kickoff event too).\n\nTickets and full event details are available on Kide.app!",
              },
            ],
            carousel_slides: [
              {
                image_url:
                  "https://opiskelijakunta.net/wp-content/uploads/2025/09/HAALARIMERKIT-4.jpg",
                alt: "Overall patches",
              },
            ],
          }),
        ],
      },
    },

    // 5. Advocacy (/en/advocacy)
    {
      id: "page:advocacy:en",
      slug: "advocacy",
      locale: "en",
      translationOf: "page:advocacy:fi",
      status: "published",
      data: {
        title: "Advocacy",
        page_key: "advocacy",
        description:
          "Student advocacy at Turku UAS – harassment contact persons, student representatives, volunteers, and management group reps.",
        nav_order: 4,
        show_in_nav: true,
        submenu: [
          { label: "Advocacy", href: "#advocacy", external: false },
          { label: "Harassment Contacts", href: "#harassment", external: false },
          { label: "Student Representatives", href: "#representatives", external: false },
          { label: "Volunteers", href: "#volunteers", external: false },
          { label: "Management Group Reps", href: "#management-groups", external: false },
        ],
        layout: [
          block("hero", { title: "Advocacy", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "advocacy",
            title: "Solving problems together",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-5-min.jpg",
            image_alt: "Student advocacy",
            body: [
              ...ptParagraphs([
                "The purpose of Student Union TUO is to safeguard students' rights and make the student voice heard within Turku University of Applied Sciences as well as in municipal decision-making in Turku and Salo. TUO is religiously and politically non-aligned and independent of trade unions.",
                "You can turn to TUO whenever you have a study-related issue or question. Our advocacy specialists can help mediate disputes, improve teaching quality within degree programmes, and act as a bridge between students and university staff. All inquiries are handled in strict confidence.",
              ]),
              ptBlock([
                "Contact us by email at ",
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
              { value: "20+", label: "Student inquiries per year" },
              { value: "15+", label: "Harassment reports per year" },
              { value: "5+", label: "Policy statements per year" },
            ],
          }),
          block("split_section", {
            section_id: "harassment",
            title: "Harassment Contact Persons",
            reverse: true,
            media_mode: "people",
            people_group: "hairintayhdyshenkilo",
            body: [
              ...ptParagraphs([
                "Harassment is any behaviour that the recipient experiences as unwelcome or distressing. It may relate to ethnicity, sexuality, socio-economic background, religion, physical characteristics, or gender. Harassment also includes bullying and discrimination within the higher education community.",
                "Every student has the right to equal treatment and to physical and psychological integrity. Under the Non-Discrimination Act, students must not be treated unequally based on personal characteristics, and the Equality Act guarantees gender equality in education. Gender diversity must be recognised and respected across campus.",
              ]),
              ptBlock("Get in touch", { style: "h3" }),
              ptBlock(
                "You can reach out to a TUO harassment contact person whenever you need an impartial listener. Our contact persons also support you if you wish to escalate a harassment or equality issue. All conversations are strictly confidential and no written notes are kept, except where there is an immediate threat of violence to yourself or another member of the campus community.",
              ),
              ptBlock([
                "Reach our harassment contact persons via ",
                {
                  text: "this contact form",
                  href: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=hrwyq_ISOEuyYsV3WYLiQeSDfQ7wFmlOh7GmSyEnwitUMlFJVFFCQVo5UUI3S0tGUENPR0Y5QjBPTi4u",
                  blank: true,
                },
                " or directly by email.",
              ]),
            ],
          }),
          block("split_section", {
            section_id: "representatives",
            title: "Student Representatives",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-9-min.jpg",
            image_alt: "Student representatives",
            body: ptParagraphs([
              "Every year, Student Union TUO appoints student representatives to influential decision-making bodies both inside and outside the university. These everyday heroes bring the views of Turku UAS students straight to the tables where key decisions are made. One of a representative's most important tasks is keeping an ear to the ground so that studying at Turku UAS is welcoming and fair for everyone. You are never alone in the role — TUO staff provide training and support whenever you need it. Could you be our next student representative?",
            ]),
          }),
          block("accordion_section", {
            columns: "3",
            width: "default",
            items: [
              {
                title: "Internal Turku UAS bodies",
                content:
                  "**Examination Board**\nMarko Grönlund\n\n**Academic Affairs Committee**\nJuulia Santanen\nDeputy: Marko Grönlund\n\n**Turku UAS Ltd Board of Directors**\nStudent representative Cia Lehtola\n[cia.lehtola@edu.turkuamk.fi](mailto:cia.lehtola@edu.turkuamk.fi)",
              },
              {
                title: "External bodies",
                content:
                  "**Turku Student Village Foundation (TYS) Board**\nRoosa Koli\n\n**Regional Cooperation Group (MYR)***\nToni Saari\n\n* Full representative appointed by TUO every two years",
              },
              {
                title: "FSHS (YTHS)",
                content: "**FSHS Council Member**\nMarko Grönlund",
              },
            ],
          }),
          block("split_section", {
            section_id: "volunteers",
            title: "TUO Volunteers",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-8-min.jpg",
            image_alt: "TUO Volunteers",
            body: [
              ptBlock([
                "As a TUO volunteer, you can brainstorm and organise leisure activities and student events together with the TUO Board. We have a strong tradition of flagship events, and we always welcome fresh ideas! You decide how much time you want to contribute. Email us at ",
                { text: "tuo@opiskelijakunta.net", strong: true },
                " and join the ",
                {
                  text: "TUO Community WhatsApp group.",
                  href: "https://chat.whatsapp.com/EWKs4FqlalK9txTomM4L5Z",
                  blank: true,
                },
              ]),
            ],
          }),
          block("split_section", {
            section_id: "management-groups",
            title: "Management Group Representatives",
            reverse: false,
            media_mode: "accordion",
            accordion_group: "jory-en",
            body: ptParagraphs([
              "Management group representatives serve as messengers between students and staff in their faculty sector. A key part of the role is listening to student feedback about courses and campus operations and bringing those topics forward in meetings.",
              "Each sector holds monthly meetings with university representatives and student reps, and representatives also join their faculty sector's management group meetings twice a year.",
              "TUO trains all management group representatives and supports them throughout the year. Let's improve campus life together!",
            ]),
            accordion_items: [
              {
                title: "Engineering and Business",
                content:
                  "- Degree Programme in International Business (1 seat): Enrique Romero Valderrama\n- Degree Programme in Information and Communications Technology (1 seat): Artturi Lunnas\n- Business Administration, Turku (1 seat): Henna Kääntö\n- Sales (1 seat): Open seat!\n- Business Logistics (1 seat): Tony Paldan\n- Business Information Technology (1 seat): Iitu Kuusrainen\n- Information and Communications Technology (1 seat): Sara Sandberg\n- Automotive and Transport Engineering (1 seat): Roope Autio\n- Energy and Environmental Engineering (1 seat): Oona Kaarmela\n- Mechanical Engineering (1 seat): Petteri Alatalo\n- Electrical and Automation Engineering (1 seat): Eetu Pärssinen\n- Process and Materials Engineering (1 seat): Linda Aholainen\n- Civil Engineering (1 seat): Open seat!\n- Industrial Management and Engineering (1 seat): Tuomas Mäkelä\n- Construction Management (1 seat): Josefina Satto\n- Financial Services (1 seat): Henri Tran\n- Construction Architecture (1 seat): Mio Luukkonen\n- Financial Management (1 seat): Miska Risku\n- Tourism and Wellness Business (1 seat): Juulia Tuomenharju\n\nInterested in an open seat? Email [edunvalvonta@opiskelijakunta.net](mailto:edunvalvonta@opiskelijakunta.net) and become a student advocacy hero!",
              },
              {
                title: "Health and Well-being",
                content:
                  "- Dental Technology / Oral Hygiene (1 seat): Open seat!\n- Biomedical Laboratory Science / Radiography (1 seat): Open seat!\n- Physiotherapy / Occupational Therapy (1 seat): Open seat!\n- Social Services (1 seat): Rosa Hynynen\n- Public Health Nursing / Midwifery / Emergency Care (1 seat): Open seat!\n- Nursing, Turku & Salo (2 seats): Jesse Mäki, one seat open!\n- Master School (1 seat): Open seat!\n\nInterested in an open seat? Email [edunvalvonta@opiskelijakunta.net](mailto:edunvalvonta@opiskelijakunta.net) and become a student advocacy hero!",
              },
              {
                title: "Arts Academy",
                content:
                  "- Fine Arts (fine arts 1, photography 1, animation 1 — 3 seats total): Open seats!\n- Media Arts (film 1, journalism 1, advertising design 1, production & project management 1 — 4 seats total): Santeri Rautiainen, three seats open!\n- Performing Arts (music 1, dance 1, circus 1, theatre 1 — 4 seats total): Jasmin Anttila, three seats open!\n\nInterested in an open seat? Email [edunvalvonta@opiskelijakunta.net](mailto:edunvalvonta@opiskelijakunta.net) and become a student advocacy hero!",
              },
            ],
          }),
        ],
      },
    },

    // 6. Services (/en/services)
    {
      id: "page:services:en",
      slug: "services",
      locale: "en",
      translationOf: "page:services:fi",
      status: "published",
      data: {
        title: "Services",
        page_key: "services",
        description:
          "TUO Lounge, student events, equipment lending service, and free student legal aid in Turku.",
        nav_order: 5,
        show_in_nav: true,
        submenu: [
          { label: "TUO Lounge", href: "#lounge", external: false },
          { label: "Events", href: "#events", external: false },
          { label: "Equipment Lending", href: "#lending", external: false },
          { label: "Legal Aid", href: "#legal-aid", external: false },
        ],
        layout: [
          block("hero", { title: "Services", variant: "page", overlay: true }),
          block("page_nav", { items: [] }),
          block("split_section", {
            section_id: "lounge",
            title: "TUO Lounge",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-4-min.jpg",
            image_alt: "TUO Lounge",
            cta_label: "Opening hours",
            cta_href: "/en/contact/#lounge",
            cta_external: false,
            body: [
              ptBlock(
                "You can find TUO Lounge on the 2nd floor of EduCity in room 2069 Kahvio. Drop by between lectures or on your lunch break to play billiards, enjoy a hot drink, or challenge a friend to NHL on PlayStation. TUO staff are also on hand at the Lounge to help with membership and study-related questions.",
              ),
              ptBlock([
                "At TUO Lounge you can buy TUO merchandise such as overall patches, shot glasses, and water bottles, as well as Turku UAS hoodies, sweatshirts, and t-shirts. Turku UAS branded apparel is also available in our ",
                { text: "online store", href: "https://go.innoflame.fi/goshop/TUO", blank: true },
                ".",
              ]),
              ptBlock(
                "Pop in regularly — you might spot seasonal discounts and special campus campaigns!",
              ),
            ],
          }),
          block("split_section", {
            section_id: "events",
            title: "Events",
            reverse: true,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-6-min.jpg",
            image_alt: "TUO Events",
            cta_label: "View event calendar",
            cta_href: "/en/news/#calendar",
            cta_external: false,
            body: ptParagraphs([
              "Student Union TUO organises a wide range of student events every year — from the iconic Keltanokkabileet (KNB) in autumn with over 1,000 students, to spring bus tours like Landerundi exploring nearby municipalities around Turku.",
              "TUO members enjoy discounted ticket prices to every TUO event along with special member perks.",
              "Your TUO membership also unlocks OPKU+ event discounts in several other Finnish cities — check out what is happening in the Helsinki metropolitan area or Jyväskylä!",
              "For event questions, email tapahtumat@opiskelijakunta.net.",
            ]),
          }),
          block("split_section", {
            section_id: "lending",
            title: "Equipment Lending",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-121-min.jpg",
            image_alt: "TUO Equipment Lending",
            body: ptParagraphs([
              "Students can borrow a variety of items from Student Union TUO for student hangouts and events — including board games, outdoor games, thermoses, a coffee maker, electric kettle, and more.",
              "To inquire about borrowing equipment, email tuo@opiskelijakunta.net. Borrowed items are picked up from and returned to TUO Lounge. Feel free to suggest new items for our lending inventory using the same email address!",
            ]),
          }),
          block("split_section", {
            section_id: "legal-aid",
            title: "Legal Aid & Advice",
            reverse: true,
            media_mode: "accordion",
            body: ptParagraphs([
              "Dealing with a legal question regarding a rental contract or employment agreement? Wondering about inheritance, family law, disputed invoices, starting a company, or student association bylaws?",
              "The Legal Aid Committee operated by Lex ry (the University of Turku law students' association) offers free legal advice year-round to all members of TYY, ÅAS, and Student Union TUO — now also covering criminal law inquiries.",
              "The committee is staffed by law students dedicated to helping fellow students to the best of their knowledge and expertise.",
            ]),
            accordion_items: [
              {
                title: "How to contact the Legal Aid Committee",
                content:
                  "• Visit in person during office hours (Rehtorinpellonkatu 4 A)\n\n• Call during office hours at +358 45 843 3428, or\n\n• Send an email to: tyy-oikeusapu@utu.fi.",
              },
              {
                title: "What information should I provide?",
                content:
                  "All cases and client details are strictly confidential. When reaching out, describe your situation in as much detail as possible: what happened, when, and what questions you have. Please note that the committee does not provide tax law advice or draft legal documents on clients' behalf.",
              },
              {
                title: "Where and when are office hours?",
                content:
                  "Office hours take place every Wednesday from 18:00 to 20:00 in meeting room Virtanen next to the TYY office. Service is available in Finnish, Swedish, and English. Winter recess begins after the 17 December session.",
              },
              {
                title: "How do I prove eligibility?",
                content:
                  "Please be ready to verify your student status with your student card or by sending your email from your university email address.",
              },
            ],
          }),
        ],
      },
    },

    // 7. Contact (/en/contact)
    {
      id: "page:contact:en",
      slug: "contact",
      locale: "en",
      translationOf: "page:contact:fi",
      status: "published",
      data: {
        title: "Contact",
        page_key: "contact",
        description:
          "Contact Student Union TUO – TUO Lounge opening hours, office address, invoicing details, and feedback form.",
        nav_order: 6,
        show_in_nav: true,
        submenu: [
          { label: "TUO Lounge", href: "#lounge", external: false },
          { label: "Office", href: "#office", external: false },
          { label: "Invoicing", href: "#invoicing", external: false },
          { label: "Our Contacts", href: "#our-contacts", external: false },
          { label: "Give Feedback", href: "#feedback", external: false },
        ],
        layout: [
          block("hero", { title: "Contact", variant: "page", overlay: true }),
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
                "Find TUO Lounge on the 2nd floor of EduCity in room 2069 Kahvio!",
                "Drop by TUO Lounge to play PlayStation with friends between classes or pick up Campus Shop merchandise. You can also borrow billiards and table football equipment, or get help with membership matters such as activating your digital student card.",
                "TUO Lounge is generally open every weekday:",
                "Mon 10:00–15:00\nTue 10:00–15:00\nWed 10:00–15:00\nThu 10:00–15:00\nFri 10:00–15:00",
              ]),
              ptBlock([
                "We publish any weekly schedule updates on our ",
                {
                  text: "Instagram",
                  href: "https://www.instagram.com/opiskelijakunta_tuo/",
                  blank: true,
                },
                "!",
              ]),
            ],
          }),
          block("contact_embed", {
            left_id: "office",
            left_title: "Office",
            left_body: [
              ptBlock(
                "Student Union of Turku University of Applied Sciences – TUO\nJoukahaisenkatu 7\n20520 Turku, Finland",
              ),
              ptBlock([
                { text: "TUO Lounge:", strong: true },
                "\nEduCity, 2nd floor, room 2069 Kahvio",
              ]),
              ptBlock([
                { text: "Email: ", strong: true },
                {
                  text: "tuo@opiskelijakunta.net",
                  href: "mailto:tuo@opiskelijakunta.net",
                  strong: true,
                },
                "\n",
                { text: "We reply to emails within one business day.", em: true },
              ]),
            ],
            right_id: "invoicing",
            right_title: "Invoicing Details",
            right_body: [
              ptBlock([{ text: "Business ID (Y-tunnus): ", strong: true }, "2045784-1"]),
              ptBlock([
                { text: "E-invoicing address:", strong: true },
                "\nEDI / OVT identifier: 003720457841\nOperator: BasWare, BAWCFI22",
              ]),
              ptBlock("The Student Union accepts invoices exclusively via e-invoicing."),
            ],
            show_feedback_form: false,
            show_map: false,
          }),
          block("rich_text_section", {
            section_id: "our-contacts",
            title: "Our Contacts",
            width: "default",
            surface: "elevated",
            padding: "md",
            centered: true,
            body: [
              ptBlock([
                "You can reach everyone at ",
                { text: "tuo@opiskelijakunta.net", href: "mailto:tuo@opiskelijakunta.net" },
                ". Find individual contact details via the buttons below.",
              ]),
            ],
            buttons: [
              { label: "Board", href: "/en/student-union/#board", external: false },
              { label: "Staff", href: "/en/student-union/#staff", external: false },
              {
                label: "Representative Council",
                href: "/en/student-union/#council",
                external: false,
              },
            ],
          }),
          block("contact_embed", {
            show_feedback_form: true,
            feedback_id: "feedback",
            feedback_title: "Give Feedback",
            feedback_action: "https://opiskelijakunta.net/yhteystiedot/",
            show_map: false,
          }),
        ],
      },
    },

    // 8. FAQ (/en/faq)
    {
      id: "page:faq:en",
      slug: "faq",
      locale: "en",
      translationOf: "page:faq:fi",
      status: "published",
      data: {
        title: "FAQ",
        page_key: "faq",
        description:
          "Frequently asked questions about Student Union TUO event tickets, overall patches, and membership.",
        nav_order: 7,
        show_in_nav: true,
        submenu: [],
        layout: [
          block("hero", { title: "Frequently Asked Questions", variant: "page", overlay: true }),
          block("accordion_section", {
            title: "FAQ",
            columns: "1",
            width: "narrow",
            group_name: "faq",
            items: [
              {
                title: "I sold my ticket, but I cannot transfer it in Kide.app — what should I do?",
                content:
                  "If it is a member ticket, email the ticket details, your name, and the buyer's name to [tapahtumat@opiskelijakunta.net](mailto:tapahtumat@opiskelijakunta.net). Note that dietary choices attached to a ticket cannot be changed by the new buyer. If it is a non-member ticket, please let us know as well — the new ticket holder should stop by TUO Lounge or the designated info/issues desk on the event day to redeem the ticket.\n\nMost non-member tickets can be transferred directly in Kide.app, but if that isn't possible, contact us at [tapahtumat@opiskelijakunta.net](mailto:tapahtumat@opiskelijakunta.net).",
              },
              {
                title: "Can I sell my member ticket to a non-member?",
                content:
                  "Yes! The buyer simply pays the price difference during ticket exchange. On the event day, the buyer must visit TUO Lounge or the designated info/issues desk so the ticket can be validated. If a TUO member buys a non-member ticket, the price difference is not refunded.",
              },
              {
                title:
                  "Can a friend pick up or use my ticket if I can't make it to ticket exchange?",
                content:
                  "Yes! If the ticket cannot be transferred in Kide.app, we need written permission from you confirming your friend may redeem your ticket. Send it in advance to [tapahtumat@opiskelijakunta.net](mailto:tapahtumat@opiskelijakunta.net). Alternatively, your friend may call you at the ticket exchange desk so our staff can hear you give permission.",
              },
              {
                title: "Can I pick up my ticket after ticket exchange has ended?",
                content:
                  "Normally no, though appro events may have exceptions — afterparty wristbands can usually still be collected at the map return checkpoint. For Landerundi, ticket exchange hours are strictly enforced. For the latest updates, follow [@opiskelijakunta_tuo](https://www.instagram.com/opiskelijakunta_tuo/) on Instagram.",
              },
              {
                title: "I lost my overall patch or missed collecting it — what can I do?",
                content:
                  "TUO orders patches strictly according to ticket sales, so only one patch is issued per ticket. If you couldn't collect yours on the event day, we can arrange a separate pickup time at TUO Lounge the following week.",
              },
              {
                title: "I lost my appro map — can I get a replacement?",
                content:
                  "Each appro ticket includes one map. Lost or damaged maps cannot be replaced.",
              },
              {
                title: "I can no longer attend an event I bought a ticket for. Can I get a refund?",
                content:
                  "TUO does not refund unused tickets and purchased tickets cannot be returned. If you cannot attend, we recommend reselling your ticket to another student.",
              },
            ],
          }),
          block("split_section", {
            title: "Still have questions?",
            reverse: false,
            media_mode: "image",
            image_url:
              "https://opiskelijakunta.net/wp-content/uploads/2022/10/Nimeton-suunn.malli-7-min.jpg",
            image_alt: "Frequently asked questions",
            cta_label: "Contact us",
            cta_href: "mailto:tuo@opiskelijakunta.net?subject=FAQ%20questions",
            cta_external: false,
            body: [
              ptBlock([
                "If you have a question or suggestion for what should be covered on this page, send us an email at ",
                { text: "tuo@opiskelijakunta.net", href: "mailto:tuo@opiskelijakunta.net" },
                " with the subject line “FAQ questions”.",
              ]),
            ],
          }),
        ],
      },
    },

    // 9. Privacy Policy (/en/privacy-policy)
    {
      id: "page:privacy-policy:en",
      slug: "privacy-policy",
      locale: "en",
      translationOf: "page:privacy-policy:fi",
      status: "published",
      data: {
        title: "Privacy Policy",
        page_key: "privacy-policy",
        description:
          "Privacy Policy of the Student Union of Turku University of Applied Sciences (TUO).",
        nav_order: 99,
        show_in_nav: false,
        submenu: [],
        layout: [
          block("rich_text_section", {
            title: "Privacy Policy",
            width: "narrow",
            surface: "none",
            padding: "lg",
            centered: false,
            body: [
              ...ptParagraphs([
                "The operations of the Student Union require the processing of personal data based on statutory obligations, legitimate interest, another relevant connection, or the data subject's explicit consent. Personal data is used, for example, to manage and develop membership and customer relationships, fulfil employment and elected-office duties, run student democracy, recognise study credits for tutoring or union positions, communicate with members, and organise events.",
                "Data may also be processed for archiving purposes in the public interest, or for scientific, historical research, or statistical purposes.",
                "Privacy and information security are core values for the Student Union, and we follow good data processing practices at all times.",
                "Personal data is primarily collected directly from the data subject. In addition, technical information about visitors' devices may be collected on our websites using cookies and similar technologies such as analytics. Customer relationship data is received through the shared student union online store.",
                "Collected data is disclosed to relevant parties only to the extent necessary. For example, to issue a digital student card, member data is shared with the card provider; to enable member-priced purchases, data is shared with the online store; to record study credits earned from tutoring or positions of trust, data is shared with the university; to send meeting invitations to student representatives, data is shared with the relevant administrative body; and to process salaries or allowances, data is shared with our payroll provider.",
                "Personal data may also be disclosed to public authorities as required by applicable law.",
                "Under the General Data Protection Regulation (GDPR), you have the right to inspect the personal data stored about you. Please submit inspection requests in writing by email to tuo@opiskelijakunta.net so that we can verify your identity, specifying which data and time period you wish to review. If requests are manifestly unfounded or excessive — particularly due to repetition — TUO may charge a reasonable fee or decline to act on the request.",
                "The Student Union rectifies, erases, or completes inaccurate, unnecessary, incomplete, or outdated personal data either on its own initiative or at the data subject's request. To request a correction, contact tuo@opiskelijakunta.net. You can also update your own membership details directly through the membership portal.",
                "Further information about data processing is provided in each specific privacy notice. Any privacy inquiries can be sent to tuo@opiskelijakunta.net.",
                "The Student Union is committed to the following data protection principles:",
              ]),
              ...ptList([
                [
                  { text: "Lawfulness, fairness, and transparency: ", strong: true },
                  "Every processing activity has a clear legal basis and is communicated transparently to data subjects.",
                ],
                [
                  { text: "Purpose limitation: ", strong: true },
                  "Data is processed only for the specified purposes for which it was collected or compatible purposes.",
                ],
                [
                  { text: "Data minimisation: ", strong: true },
                  "Only the personal data strictly necessary for the purpose is collected and processed.",
                ],
                [
                  { text: "Accuracy: ", strong: true },
                  "Inaccurate data is corrected, outdated data is updated, and data no longer needed is securely destroyed.",
                ],
                [
                  { text: "Storage limitation: ", strong: true },
                  "Personal data is deleted once it is no longer required, unless archived in the public interest or used for scientific, historical, or statistical purposes.",
                ],
                [
                  { text: "Integrity and confidentiality: ", strong: true },
                  "Appropriate technical and organisational safeguards maintain a strong level of information security.",
                ],
              ]),
            ],
          }),
        ],
      },
    },
  ];
}
