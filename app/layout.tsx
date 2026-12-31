import type { Metadata } from "next";
import localFont from "next/font/local";
import { JivahAssistant } from "@/components/JivahAssistant";
import { BookVisitProvider } from "@/components/BookVisitDialog";
import { ScrollVisitPrompt } from "@/components/ScrollVisitPrompt";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Main } from "@/components/Main";
import { EnquireBar } from "@/components/EnquireBar";
import { Preloader } from "@/components/Preloader";
import "./globals.css";

/** Body copy, labels, buttons (Figtree) */
const figtree = localFont({
  src: "./fonts/Figtree-Variable.woff2",
  variable: "--font-jivah-sans",
  weight: "300 900",
  display: "swap",
});

/** Headlines, project names, big numbers (Newsreader) - 25 Dec: user picked font 8 from the board. */
const newsreader = localFont({
  src: "./fonts/Newsreader-Variable.woff2",
  variable: "--font-jivah-display",
  weight: "200 800",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: {
    default: "Jivah Realty — Better living, where you belong.",
    template: "%s · Jivah Realty",
  },
  description:
    "Homes planned around the way families really live. Mixed-use neighbourhoods in the cities people already call home.",
  icons: {
    icon: [
      { url: `${basePath}/favicon.ico`, sizes: "any" },
      { url: `${basePath}/icon.png`, type: "image/png", sizes: "32px" },
    ],
    apple: [{ url: `${basePath}/apple-icon.png`, sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${newsreader.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white font-sans text-ink">
        <LanguageProvider>
          <BookVisitProvider>
            <Preloader />
            <Header />
            <Main>{children}</Main>
            <Footer />
            <EnquireBar />
            <ScrollVisitPrompt />
            <JivahAssistant />
          </BookVisitProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
