import type { Metadata } from "next";
import { Playfair_Display, Lato, Dancing_Script } from "next/font/google";
import Script from "next/script";
import "./globals.css";

// Zonder dit zou Next.js de datum-afhankelijke metadata/JSON-LD hieronder
// "bevriezen" op de datum van de laatste deploy, in plaats van elke bezoeker
// de juiste seizoensinfo te tonen.
export const dynamic = "force-dynamic";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

const dancingScript = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["700"],
});

// Kerst meenemen menu seizoen: 15 oktober – 2 januari (zelfde als op de homepage)
function getKerstMeenemenSeason(): { active: boolean; start: string; end: string } {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const year = now.getFullYear();

  if (month === 10 && day >= 15) return { active: true, start: `${year}-10-15`, end: `${year + 1}-01-02` };
  if (month === 11 || month === 12) return { active: true, start: `${year}-10-15`, end: `${year + 1}-01-02` };
  if (month === 1 && day <= 2) return { active: true, start: `${year - 1}-10-15`, end: `${year}-01-02` };

  return { active: false, start: `${year}-10-15`, end: `${year + 1}-01-02` };
}

export function generateMetadata(): Metadata {
  const { active } = getKerstMeenemenSeason();

  if (active) {
    return {
      title: "Kerst & Nieuwjaar Afhaalmenu 2026 | Han King Wok & Grill – Tielt-Winge",
      description:
        "Bestel uw Kerst- en Nieuwjaarsmenu om mee te nemen bij Han King Wok & Grill in Tielt-Winge. Beschikbaar op 24/12, 25/12, 31/12 en 01/01 — €70 per menu voor 2 personen. Cadeaubonnen zijn ook verkrijgbaar. Enkel telefonisch te bestellen: 016 888 013.",
    };
  }

  return {
    title: "Han King Wok & Grill – Aziatisch Restaurant in Leuven",
    description:
      "Geniet van ons all-you-can-eat lunchbuffet en à-la-carte diner met Aziatische en Europese gerechten. Reserveer nu!",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { active, start, end } = getKerstMeenemenSeason();

  const restaurantJsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Han King Wok & Grill",
    image: "https://hankingwok.be/Logo/hanking_logo_text_transparent_final.png",
    telephone: "+32 16 88 80 13",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Leuvensesteenweg 268",
      addressLocality: "Tielt-Winge",
      postalCode: "3390",
      addressCountry: "BE",
    },
    servesCuisine: ["Aziatisch", "Europees"],
    url: "https://hankingwok.be",
    menu: "https://hankingwok.be/meenemen",
    ...(active && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Kerst & Nieuwjaar Afhaalmenu",
        itemListElement: [
          {
            "@type": "Offer",
            name: "Kerst & Nieuwjaar Meenemen Menu voor 2 personen",
            price: "70.00",
            priceCurrency: "EUR",
            availabilityStarts: start,
            availabilityEnds: end,
            description:
              "Soep, feestelijke hapjesmix, hoofdgerecht en dessert voor 2 personen. Beschikbaar op 24/12 avond, 25/12 hele dag, 31/12 avond en 01/01.",
          },
          {
            "@type": "Offer",
            name: "Cadeaubon Han King Wok & Grill",
            priceCurrency: "EUR",
            availabilityStarts: start,
            availabilityEnds: end,
            description:
              "Cadeaubonnen zijn verkrijgbaar bij Han King Wok & Grill — ideaal als kerstcadeau.",
          },
        ],
      },
    }),
  };

  return (
    <html lang="nl" className={`${playfair.variable} ${lato.variable} ${dancingScript.variable}`}>
      <body className="min-h-full flex flex-col bg-stone-50 text-stone-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <Script id="gtm-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PB4VN3X2"
        />
        {children}
      </body>
    </html>
  );
}
