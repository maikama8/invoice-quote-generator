import type { Metadata } from "next";
import { Courier_Prime } from "next/font/google";
import { Suspense } from "react";
import { Shell } from "@/components/shell";
import { formatRate } from "@/lib/format";
import { getBusiness } from "@/server/books";
import "./globals.css";

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-courier",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Daybook",
    template: "%s · Daybook",
  },
  description: "Quotes and invoices with VAT, multi-currency totals, and branded PDFs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${courierPrime.variable} h-full antialiased`}>
      <body className="min-h-full bg-desk font-sans text-ink">
        <Suspense fallback={<div className="min-h-screen bg-desk" />}>
          <Shell
            meta={
              <Suspense fallback={<span>Opening the books…</span>}>
                <BookMeta />
              </Suspense>
            }
          >
            {children}
          </Shell>
        </Suspense>
      </body>
    </html>
  );
}

async function BookMeta() {
  const business = await getBusiness();
  return (
    <>
      <p>{business.tradingName}</p>
      <p>
        {business.taxName} {formatRate(business.taxRateBps)} · {business.defaultCurrency}
      </p>
    </>
  );
}
