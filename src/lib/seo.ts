export const SITE_URL = "https://asseto.in";
export const SITE_NAME = "Asseto";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const PHONE_DISPLAY = "+91 97444 17999";
export const PHONE_E164 = "+919744417999";
export const WHATSAPP_URL = "https://wa.me/919744417999";
export const EMAIL = "info@asseto.in";
export const INSTAGRAM_URL = "https://www.instagram.com/asseto.in/";

export const absoluteUrl = (path: string) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;

/** Business entity — only facts shown on the site itself. */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "AutoDealer"],
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  image: DEFAULT_OG_IMAGE,
  description:
    "Kerala's premium asset partner for property resale, property rentals, car resale and car rentals.",
  telephone: PHONE_E164,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: { "@type": "State", name: "Kerala" },
  founder: { "@type": "Person", name: "Finos Arangadan" },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: PHONE_E164,
    contactType: "customer service",
    areaServed: "IN",
  },
  sameAs: [INSTAGRAM_URL],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#business` },
};
