import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shah & Associates | Chartered Accountant Firm | GST, ITR, Audit | Ahmedabad",
  description: "ICAI member CA firm in Ahmedabad. GST filing, ITR, company registration, audit & NRI tax services. 15+ years experience. Free first consultation.",
  keywords: "chartered accountant Ahmedabad, CA firm Gujarat, GST filing Ahmedabad, ITR filing Surat, company registration Gujarat, NRI tax services, audit firm Ahmedabad, ICAI CA",
  openGraph: {
    title: "Shah & Associates | CA Firm Ahmedabad",
    description: "ICAI member CA firm. GST, ITR, Audit, Company Registration & NRI Tax services. Free consultation.",
    type: "website",
    locale: "en_IN",
  },
  other: { "geo.region": "IN-GJ", "geo.placename": "Ahmedabad" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
