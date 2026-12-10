import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { getServices, hasProjects } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { hasLocale, locales, ogLocales, localePath, type Locale } from "@/lib/i18n/config";
import { organizationJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

// Polices hébergées avec le site (licence OFL) : pas de dépendance à Google Fonts,
// donc un affichage plus rapide, plus privé, et un build qui ne dépend pas d'un réseau externe.
const sora = localFont({
  src: "../fonts/sora-latin-wght-normal.woff2",
  variable: "--font-sora",
  weight: "100 800",
  display: "swap",
});

const inter = localFont({
  src: "../fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.site.homeTitle, template: "%s | DovSofTech" },
    description: dict.site.description,
    openGraph: {
      type: "website",
      locale: ogLocales[lang],
      siteName: site.name,
      title: dict.site.homeSocialTitle,
      description: dict.site.description,
      url: localePath(lang, "/"),
      images: [
        { url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: dict.site.ogAlt },
      ],
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/icon.png" },
  };
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0B2545" },
  ],
};

// Applique le thème avant l'affichage (pas de flash) : choix enregistré, sinon préférence du système.
const themeScript = `
(function () {
  try {
    var t = localStorage.getItem("theme");
    if (t === "dark" || (t !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      document.documentElement.classList.add("dark");
    }
  } catch (e) {}
})();
`;

export default async function RootLayout({ children, params }: Props) {
  const { lang: raw } = await params;
  if (!hasLocale(raw)) notFound();
  const lang: Locale = raw;
  const dict = getDictionary(lang);
  const services = getServices(dict);

  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${sora.variable} ${inter.variable} font-sans`}>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          {dict.common.skip}
        </a>
        <JsonLd data={organizationJsonLd(lang, dict, services)} />
        <Header
          lang={lang}
          hasProjects={hasProjects}
          labels={{
            ...dict.nav,
            quote: dict.common.quote,
            logoAlt: dict.common.logoAlt,
          }}
        />
        <main id="contenu">{children}</main>
        <Footer lang={lang} />
        <WhatsAppButton
          label={dict.whatsapp.aria}
          message={dict.whatsapp.info}
        />
      </body>
    </html>
  );
}
