import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://portfolio-flavio-carvalho.vercel.app"),
  title: "Flávio Carvalho — Portfólio",
  description:
    "Flávio Carvalho — conteúdo, identidade e movimento para marcas. Projetos reais em design, social media e audiovisual.",
  icons: {
    icon: "/assets/favicon.svg",
    type: "image/svg+xml",
  },
  openGraph: {
    title: "Flávio Carvalho — Portfólio",
    description:
      "Conteúdo, identidade e movimento para marcas que querem ser lembradas.",
    type: "website",
    locale: "pt_BR",
    url: "https://portfolio-flavio-carvalho.vercel.app/",
    images: [
      {
        url: "/assets/og.png",
        width: 1200,
        height: 630,
        alt: "Flávio Carvalho — Portfólio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Flávio Carvalho — Portfólio",
    description:
      "Conteúdo, identidade e movimento para marcas que querem ser lembradas.",
    images: ["/assets/og.png"],
  },
  alternates: {
    canonical: "https://portfolio-flavio-carvalho.vercel.app/",
  },
  other: {
    "google-site-verification": "BI2VjJlp7d9MyFNTuv8cFgJzzl-2P0Dm5R5t0VztVFo",
  },
};

const SITE = "https://portfolio-flavio-carvalho.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#flavio`,
      name: "Flávio Carvalho",
      url: `${SITE}/`,
      image: `${SITE}/assets/og.png`,
      jobTitle: "Designer, Diretor de Arte e Motion Designer",
      description:
        "Profissional de conteúdo, identidade e movimento: design gráfico, branding, motion design e audiovisual para marcas.",
      sameAs: [
        "https://www.linkedin.com/in/flaviocarvalho0683",
        "https://www.behance.net/flaviocarvalho06",
        "https://vimeo.com/user169325354",
        "https://www.youtube.com/channel/UCjet9LbCl49CMbaDApXCpnQ",
      ],
      knowsAbout: [
        "Design gráfico",
        "Identidade visual",
        "Motion design",
        "Social media",
        "Vídeo publicitário",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "Flávio Carvalho — Portfólio",
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE}/#flavio` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#perfil`,
      url: `${SITE}/`,
      name: "Flávio Carvalho — Portfólio",
      isPartOf: { "@id": `${SITE}/#website` },
      mainEntity: { "@id": `${SITE}/#flavio` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.setAttribute('data-theme','dark')}}catch(e){}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
