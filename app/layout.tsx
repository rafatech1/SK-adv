import type { Metadata } from "next";
import { Anton, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://www.samiakarininy.adv.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Samia Karininy Advocacia | Defesa Estratégica dos Seus Direitos",
    template: "%s | Samia Karininy Advocacia",
  },
  description:
    "Advocacia especializada em Direito Previdenciário e Criminal. Aposentadorias, benefícios do INSS, BPC/LOAS, revisões, defesa criminal e Tribunal do Júri. Atendimento presencial e online. Agende sua consulta.",
  keywords: [
    "advogada previdenciarista",
    "advogada criminalista",
    "direito previdenciário",
    "direito criminal",
    "aposentadoria INSS",
    "benefício negado INSS",
    "BPC LOAS",
    "revisão de benefício",
    "defesa criminal",
    "audiência de custódia",
    "habeas corpus",
    "tribunal do júri",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Samia Karininy Advocacia",
    title: "Samia Karininy Advocacia | Seu Direito Merece Uma Defesa Forte",
    description:
      "Atendimento jurídico estratégico, transparente e personalizado para proteger seus direitos com segurança e agilidade.",
    images: [
      {
        url: "/hero-poster.jpg",
        width: 1280,
        height: 853,
        alt: "Samia Karininy Advocacia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samia Karininy Advocacia | Seu Direito Merece Uma Defesa Forte",
    description:
      "Atendimento jurídico estratégico, transparente e personalizado para proteger seus direitos.",
    images: ["/hero-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Samia Karininy Advocacia",
  description:
    "Escritório de advocacia especializado em Direito Previdenciário (aposentadorias, benefícios do INSS, BPC/LOAS, revisões) e Direito Criminal (defesa penal, Tribunal do Júri, habeas corpus, execução penal).",
  knowsAbout: [
    "Direito Previdenciário",
    "Aposentadorias e Benefícios do INSS",
    "BPC/LOAS",
    "Direito Criminal",
    "Tribunal do Júri",
    "Execução Penal",
  ],
  url: siteUrl,
  image: `${siteUrl}/hero-poster.jpg`,
  telephone: "+55-11-99999-9999",
  email: "contato@samiakarininy.adv.br",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Av. Paulista, 1000 — Sala 101",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "01310-100",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  areaServed: "BR",
  founder: {
    "@type": "Person",
    name: "Samia Karininy",
    jobTitle: "Advogada",
  },
  sameAs: [
    "https://www.instagram.com/samiakarininy.adv",
    "https://www.linkedin.com/in/samiakarininy-adv",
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
      className={`${anton.variable} ${instrument.variable} ${inter.variable}`}
    >
      <body
        className="grain antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
