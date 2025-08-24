import "~/styles/globals.scss";

import { type Metadata } from "next";
import { Geist } from "next/font/google";
import Providers from "~/components/providers";

export const metadata: Metadata = {
  title: "Dekamond Task",
  description: "Dekamond Frontend login page Task",
};

const geist = Geist({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
