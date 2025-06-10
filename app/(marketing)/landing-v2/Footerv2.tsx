import Link from "next/link";
import React from "react";

export const FooterV2: React.FC = () => {
  const handleNavClick = (item: string) => {
    const sectionId = item.toLowerCase().replace(" ", "-") + "-section";
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-regular mb-4 font-poppins">MRKT</h3>
            <p className="text-gray-400">
              Unlock Smarter, Faster Traders with AI-Powered Market Research
              Platform
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["Features", "Affiliates", "Pricing"].map((item, index) => (
                <li key={index}>
                  <a
                    href={
                      item === "Affiliates"
                        ? "https://mrkt.tolt.io/onboarding"
                        : "#"
                    }
                    onClick={(e) => {
                      if (item === "Affiliates") {
                        // Don't prevent default for Affiliates to allow external navigation
                        return;
                      }
                      e.preventDefault();
                      handleNavClick(item);
                    }}
                    className="text-gray-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/disclaimer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://x.com/MRKT_AI"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/mrkt_ai"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@MRKT-AI"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/mrktedge-ai/about/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@mrkt_ai?lang=en"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>
        {/* <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2024 MRKT Technologies Inc. All rights reserved.</p>
        </div> */}
        <div className="flex justify-center">
          <Disclaimer />
        </div>
      </div>
    </footer>
  );
};

const Disclaimer = () => (
  <div className="max-w-4xl px-4 py-6 text-zinc-500">
    <p className="leading-relaxed text-md text-justify">
      Disclaimer: MRKT is a market intelligence and data analytics platform. We
      are not a brokerage, investment advisor, or financial institution. The
      platform provides AI-powered analysis of market events and economic data
      for informational purposes only. We do not provide financial advice,
      investment recommendations, or trading signals. The insights and analysis
      provided through our platform should not be considered as certified
      financial education or professional trading advice. Users should conduct
      their own research and consult with qualified financial professionals
      before making any investment decisions. All platform features and analysis
      are provided &ldquo;as is&rdquo; without any guarantees of accuracy or
      specific trading outcomes. All sales are final, and we do not offer
      refunds.
    </p>
  </div>
);
