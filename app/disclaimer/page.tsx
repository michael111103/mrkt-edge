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
      <div className="absolute inset-0 top-0 bg-black overflow-y-auto pt-24 pb-16">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="relative">
            <h1 className="text-4xl font-bold mb-12 text-center text-white">
              Disclaimer
            </h1>
          </div>
          <div className="prose prose-invert mx-auto">
            <div className="space-y-8 text-zinc-300">
              <p className="text-sm text-zinc-500 text-right">
                Last updated: February 5, 2024
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Platform Purpose
              </h2>
              <p className="leading-relaxed">
                MRKT is a market research platform designed to educate and
                inform users by providing data insights, AI-driven summaries,
                and financial data. As a market research technology product, our
                goal is to empower users with knowledge, helping them better
                understand market trends, economic developments, and regulatory
                changes.
              </p>

              <p className="leading-relaxed">
                MRKT is not a brokerage, investment advisor, or financial
                institution. We do not facilitate trades, offer investment
                recommendations, or provide personalized financial advice. Our
                platform aggregates and analyzes publicly available information
                to enhance financial literacy, but all content—including
                AI-generated summaries and analyses—is strictly for
                informational and educational purposes.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Information Collection
              </h2>
              <p className="leading-relaxed">
                We may collect personal information (such as name and email),
                usage data (device information, IP address), and data from
                third-party services. This information is used to provide and
                improve our platform, process transactions, analyze usage
                trends, and communicate important updates.
              </p>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                AI-Generated Content
              </h2>
              <p className="leading-relaxed">
                MRKT leverages artificial intelligence to generate summaries and
                analysis of publicly available information, including market
                headlines, economic data, central bank events, and earnings
                reports. While we prioritize accuracy and relevance,
                AI-generated content may occasionally contain inaccuracies or
                misinterpretations.
              </p>

              <p className="leading-relaxed">
                Users should verify information by consulting original sources,
                which MRKT strives to provide whenever possible. AI-generated
                summaries are not exact reproductions of original content and
                should not be considered substitutes for professional expertise
                or judgment.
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
                <li>
                  By using MRKT, you acknowledge that neither the platform nor
                  its team bears any responsibility for decisions or actions
                  taken based on platform content.
                </li>
              </ul>

              <h2 className="text-2xl font-semibold text-white mt-8 mb-4">
                Terms of Service
              </h2>
              <p className="leading-relaxed">
                By using MRKT, you agree to comply with our Terms of Service.
                You must be at least 18 years old to use our platform and are
                responsible for maintaining the security of your account
                credentials. All sales are final, and we do not offer refunds.
                We reserve the right to suspend or terminate access for
                violations of our terms.
              </p>

              <p className="leading-relaxed">
                All content, trademarks, and technology on MRKT are our property
                or that of our licensors. Users may not copy, reproduce, or
                distribute any platform content without prior written
                permission.
              </p>

              <p className="leading-relaxed">
                For questions about these Terms, please contact us at{" "}
                support@mrktedge.ai.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
