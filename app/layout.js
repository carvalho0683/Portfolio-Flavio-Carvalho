import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://portfolio-flavio-carvalho.vercel.app"),
  title: "Flávio Carvalho — Conteúdo, identidade e movimento",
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

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
