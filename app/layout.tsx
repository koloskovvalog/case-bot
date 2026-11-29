import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CASEUP — CS2 Case Opening",
  description: "Открывай кейсы, собирай скины и соревнуйся в CASEUP.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
