import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://marieamadei.github.io/streetbeat-lega-mission/"),
  title: {
    default: "Mission & Care Intelligence | Streetbeat",
    template: "%s | Streetbeat",
  },
  description:
    "Una visione Streetbeat per collegare persone, percorsi, centri, territorio, ricerca e sostenibilità nella Lega del Filo d’Oro.",
  icons: {
    icon: "https://marieamadei.github.io/streetbeat-lega-mission/assets/streetbeat-mark-light.svg",
    shortcut:
      "https://marieamadei.github.io/streetbeat-lega-mission/assets/streetbeat-mark-light.svg",
  },
  openGraph: {
    title: "Mission & Care Intelligence | Streetbeat",
    description:
      "Un’unica intelligenza operativa per vedere prima ciò che richiede attenzione e preparare la prossima azione.",
    type: "website",
    locale: "it_IT",
    images: [
      {
        url: "assets/og-mission-network.png",
        width: 1733,
        height: 909,
        alt: "Una rete luminosa di segnali e connessioni che converge in un unico percorso",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
