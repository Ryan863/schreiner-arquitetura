import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const SITE_URL = "https://schreiner-arquitetura.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Schreiner Arquitetura | Arquitetura Autoral & Interiores em Mafra - SC e Rio Negro - PR",
  description:
    "Transformamos espaços em experiências memoráveis. Projetos arquitetônicos residenciais e comerciais, arquitetura de interiores, paisagismo e execução de obras desde dezembro de 2017 por Gabriela Schreiner Tiburski Dvojatzki.",
  keywords: [
    "Schreiner Arquitetura",
    "Gabriela Schreiner Tiburski Dvojatzki",
    "Arquitetura Mafra SC",
    "Arquiteta Rio Negro PR",
    "Projeto Arquitetônico Residencial",
    "Arquitetura de Interiores",
    "Paisagismo e Urbanismo",
    "Execução de Obras Mafra",
    "Edifício Izabel Mafra",
    "Consultórios Odontológicos Arquitetura",
  ],
  authors: [{ name: "Gabriela Schreiner Tiburski Dvojatzki" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Schreiner Arquitetura",
    title:
      "Schreiner Arquitetura | Projetos Autorais & Interiores em Mafra - SC e Rio Negro - PR",
    description:
      "Escritório ativo desde dezembro de 2017 em Mafra (SC) e Rio Negro (PR). Projetos residenciais, interiores sob medida, comerciais, paisagismo e execução de obras.",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1200,
        height: 630,
        alt: "Schreiner Arquitetura — Residência contemporânea autoral ao entardecer em Mafra e Rio Negro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Schreiner Arquitetura | Arquitetura Autoral em Mafra - SC e Rio Negro - PR",
    description:
      "Transformamos espaços em experiências memoráveis. Arquitetura, Interiores, Paisagismo e Execução de Obras desde 2017.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  additionalType: "https://schema.org/Architect",
  name: "Schreiner Arquitetura",
  description:
    "Escritório de Arquitetura Autoral, Design de Interiores, Paisagismo, Urbanismo e Execução de Obras em Mafra (SC) e Rio Negro (PR) desde dezembro de 2017.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  telephone: "+55-47-99108-4645",
  email: "gabriela_schreiner@hotmail.com",
  foundingDate: "2017-12",
  priceRange: "$$$",
  founder: {
    "@type": "Person",
    name: "Gabriela Schreiner Tiburski Dvojatzki",
    jobTitle: "Arquiteta e Urbanista",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Agropecuarista Alfredo Herbst, 270 — Bairro Vila Nova",
    addressLocality: "Mafra",
    addressRegion: "SC",
    postalCode: "89304-310",
    addressCountry: "BR",
  },
  areaServed: [
    {
      "@type": "City",
      name: "Mafra",
      containedInPlace: { "@type": "State", name: "Santa Catarina" },
    },
    {
      "@type": "City",
      name: "Rio Negro",
      containedInPlace: { "@type": "State", name: "Paraná" },
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "19:00",
    },
  ],
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Estacionamento acessível para cadeirantes",
      value: true,
    },
  ],
  sameAs: [
    "https://www.instagram.com/schreinerarquitetura/",
    "https://www.instagram.com/gabrielaschreiner/",
    "https://www.threads.net/@schreinerarquitetura",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body className="font-sans bg-[#111214] text-[#17181B] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
