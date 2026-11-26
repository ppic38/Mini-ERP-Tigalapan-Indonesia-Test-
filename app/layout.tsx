import type { Metadata } from "next";
import localFont from "next/font/local";
import { StoreHydrator } from "@/components/shell/store-hydrator";
import { BusyOverlay } from "@/components/shell/busy-overlay";
import { DialogHost } from "@/components/ui/confirm-dialog";
import { THEME_BOOT_SCRIPT } from "@/lib/shell/theme";
import "./globals.css";

// REPO TEST: font di-host sendiri (app/fonts, subset latin) supaya build tidak bergantung pada
// unduhan dari Google Fonts (di Vercel unduhan itu gagal: "Can't resolve @vercel/turbopack-next/internal/font/google/font").
const inter = localFont({
  variable: "--font-plex-sans",
  src: "./fonts/Inter-latin-variable.woff2",
  weight: "400 700",
  display: "swap",
});

const spaceGrotesk = localFont({
  variable: "--font-space-grotesk",
  src: "./fonts/SpaceGrotesk-latin-variable.woff2",
  weight: "500 700",
  display: "swap",
});

const plexMono = localFont({
  variable: "--font-plex-mono",
  src: [
    { path: "./fonts/IBMPlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexMono-600.woff2", weight: "600", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mini ERP Garmen",
  description: "Gate-to-gate order workflow — Mini ERP Garmen",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${spaceGrotesk.variable} ${plexMono.variable} h-full antialiased`}
      // Kelas `dark` dipasang skrip di <head> sebelum React mengambil alih (mode gelap), jadi atribut class boleh berbeda dari render server.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">
        <StoreHydrator />
        <BusyOverlay />
        <DialogHost />
        {children}
      </body>
    </html>
  );
}
