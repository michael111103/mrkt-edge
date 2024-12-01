"use client";

import { SiteHeader } from "@/components/site-header";
import { useRouter } from "next/navigation";

export default function DisclaimerPage() {
  const router = useRouter();

  const handleNavigate = (href: string) => {
    router.push(`/${href}`);
  };

  return (
    <>
      <SiteHeader onNavigate={handleNavigate} />
      <div className="min-h-screen bg-black text-white pt-36 flex items-center justify-center">
        <div className="container max-w-4xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-12 text-center">Disclaimer</h1>
          <div className="prose prose-invert mx-auto">
            <div className="space-y-8 text-zinc-300">
              <p className="text-lg leading-relaxed">
                MRKT is a market intelligence and data analytics platform. We
                are not a brokerage, investment advisor, or financial
                institution.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Platform Purpose
              </h2>
              <p className="leading-relaxed">
                The platform provides AI-powered analysis of market events and
                economic data for informational purposes only. We do not provide
                financial advice, investment recommendations, or trading
                signals.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Important Notice
              </h2>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  The insights and analysis provided through our platform should
                  not be considered as certified financial education or
                  professional trading advice.
                </li>
                <li>
                  Users should conduct their own research and consult with
                  qualified financial professionals before making any investment
                  decisions.
                </li>
                <li>
                  All platform features and analysis are provided &ldquo;as
                  is&rdquo; without any guarantees of accuracy or specific
                  trading outcomes.
                </li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Terms of Service
              </h2>
              <p className="leading-relaxed">
                All sales are final, and we do not offer refunds. By using our
                platform, you acknowledge and agree to these terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
