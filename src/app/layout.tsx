import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "NEXA CLEAN — Jasa Laundry Hotel & Commercial Laundry Profesional",
  description:
    "Mitra commercial laundry terpercaya untuk laundry hotel, laundry F&B restoran, linen kamar, dan seragam staf di Gresik & Jawa Timur. Clean Beyond Standards.",
  keywords: [
    "laundry hotel",
    "laundry hotel gresik",
    "laundry f&b",
    "commercial laundry",
    "laundry linen hotel",
    "laundry restoran",
    "laundry komersial jawa timur",
    "nexa clean",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "NEXA CLEAN — Jasa Laundry Hotel & Commercial Laundry Profesional",
    description:
      "Mitra commercial laundry terpercaya untuk industri perhotelan, F&B restoran, dan sektor komersial di Gresik & Jawa Timur.",
    locale: "id_ID",
    type: "website",
  },
};

const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  additionalType: "Commercial Laundry",
  name: "NEXA CLEAN",
  url: "https://nexaclean.biz.id",
  logo: "https://nexaclean.biz.id/images/nexa-clean-logo.png",
  image: "https://nexaclean.biz.id/images/workshop-hero.jpg",
  description:
    "Mitra commercial laundry untuk laundry hotel, laundry F&B restoran, linen kamar, dan seragam staf di Gresik & Jawa Timur.",
  hasMap:
    "https://www.google.com/maps/place/NEXA+CLEAN/@-7.1610745,112.6020849,21z/data=!4m6!3m5!1s0x2e77ff0010e85513:0x2b66306d787c881e!8m2!3d-7.1610966!4d112.6021164!16s%2Fg%2F11zyn3jp34",
  geo: {
    "@type": "GeoCoordinates",
    latitude: -7.1610966,
    longitude: 112.6021164,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kebomas, Gresik",
    addressRegion: "Jawa Timur",
    addressCountry: "ID",
  },
  areaServed: ["Gresik", "Jawa Timur"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${outfit.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F7F4] text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
        {children}
      </body>
    </html>
  );
}
