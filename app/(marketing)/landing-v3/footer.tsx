import { Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        {/* MRKT Column */}
        <div>
          <h2 className="text-lg font-semibold mb-3">MRKT</h2>
          <p className="text-gray-400">
            Unlock Smarter, Faster Traders with AI-Powered Market Research
            Platform
          </p>
        </div>

        {/* Connect Column */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Connect</h2>
          <div className="flex flex-wrap gap-3">
            <a
              className="flex items-center gap-2 border px-4 py-2 rounded-full"
              target="_blank"
              href="https://www.instagram.com/mrkt_ai/"
            >
              <Instagram size={16} /> mrkt_ai
            </a>
            <a
              className="flex items-center gap-2 border px-4 py-2 rounded-full"
              target="_blank"
              href="https://www.tiktok.com/@mrkt_ai"
            >
              <svg width="16" height="16" viewBox="0 0 48 48" fill="none">
                <g>
                  <path
                    d="M32 6c0 4.418 3.582 8 8 8v6.5c-3.31 0-6.5-1.07-8.99-2.89V32c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10c.34 0 .68.02 1.01.05V28.1A4 4 0 1 0 28 32V6h4z"
                    fill="currentColor"
                  />
                </g>
              </svg>{" "}
              TikTok
            </a>
            <a
              className="flex items-center gap-2 border px-4 py-2 rounded-full"
              href="https://discord.gg/5pghaPmAs9"
            >
              <svg width="16" height="16" fill="currentColor">
                <path d="M6 2a2 2 0 0 0-2 2v8l2-2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H6z" />
              </svg>{" "}
              Discord Server
            </a>
            <a
              className="flex items-center gap-2 border px-4 py-2 rounded-full"
              target="_blank"
              href="https://www.linkedin.com/company/mrktedge-ai/about/"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              className="flex items-center gap-2 border px-4 py-2 rounded-full"
              target="_blank"
              href="https://x.com/MRKT_AI"
            >
              <svg width="16" height="16" fill="currentColor">
                <path d="M5 3h6v1H5V3zm0 2h4v1H5V5zm0 2h6v1H5V7z" />
              </svg>{" "}
              X/Twitter
            </a>
            <a
              className="flex items-center gap-2 border px-4 py-2 rounded-full"
              target="_blank"
              href="https://www.youtube.com/@MRKT-AI"
            >
              <Youtube size={16} /> YouTube
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
          <ul className="text-gray-400 space-y-2">
            <li>
              <a href="#features">Features</a>
            </li>
            <li>
              <a
                href="https://mrkt.tolt.io/onboarding"
                target="_blank"
                rel="noopener noreferrer"
              >
                Affiliates
              </a>
            </li>
            <li>
              <a href="#pricing">Pricing</a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Legal</h2>
          <ul className="text-gray-400 space-y-2">
            <li>
              <a href="/disclaimer">Disclaimer</a>
            </li>
            <li>
              <a href="/privacy">Privacy</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-12 text-xs text-gray-500 max-w-7xl mx-auto px-2 md:px-0">
        <p>
          Disclaimer: MRKT is a market intelligence and data analytics platform.
          We are not a brokerage, investment advisor, or financial institution.
          The platform provides AI-powered analysis of market events and
          economic data for informational purposes only. We do not provide
          financial advice, investment recommendations, or trading signals. The
          insights and analysis provided through our platform should not be
          considered as certified financial education or professional trading
          advice. Users should conduct their own research and consult with
          qualified financial professionals before making any investment
          decisions. All platform features and analysis are provided “as is”
          without any guarantees of accuracy or specific trading outcomes. All
          sales are final, and we do not offer refunds.
        </p>
      </div>
    </footer>
  );
}
