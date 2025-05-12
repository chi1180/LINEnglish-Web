import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Toast, Toaster } from "react-hot-toast";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LINEnglish",
  description: "English learning that possibly to continue 💪",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${notoSansJP.variable} antialiased`}>
        <Providers>
          <Toaster
            position="bottom-right"
            reverseOrder={true}
            toastOptions={{ duration: 10000 }}
          />
          {children}
        </Providers>
      </body>
    </html>
  );
}
