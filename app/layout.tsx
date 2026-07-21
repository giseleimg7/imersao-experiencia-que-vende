import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const manrope = Manrope({ variable: "--font-sans", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400" });

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  return {
    metadataBase: base,
    title: "Imersão Experiência que Vende | Imagem 7",
    description: "Uma tarde para aprimorar atendimento, vendas e relacionamento — e fazer da experiência uma vantagem competitiva.",
    icons: {
      icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
      shortcut: "/favicon.png",
      apple: "/favicon.png",
    },
    openGraph: { title: "Imersão Experiência que Vende", description: "Uma tarde para aprimorar atendimento, vendas e relacionamento.", images: [{ url: new URL("/og.png", base).toString(), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: "Imersão Experiência que Vende", description: "Uma tarde para aprimorar atendimento, vendas e relacionamento.", images: [new URL("/og.png", base).toString()] },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className={`${manrope.variable} ${serif.variable}`}>{children}</body></html>;
}
