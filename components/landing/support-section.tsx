import Section from "./section";
import { Mail } from "lucide-react";

export default function SupportSection() {
  return (
    <Section title="Support" subtitle="We're Here to Help" className="bg-black">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex flex-col items-center gap-6 p-8">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center border border-violet-500/20">
            <Mail className="w-8 h-8 text-violet-500" />
          </div>
          <p className="text-lg text-zinc-300">
            Have questions or need assistance? Our support team is ready to
            help!
          </p>
          <div className="flex items-center gap-2">
            <span className="text-zinc-400">Email us at:</span>
            <a
              href="mailto:support@mrktedge.ai"
              className="text-lg font-medium text-white hover:text-violet-400 transition-colors"
            >
              support@mrktedge.ai
            </a>
          </div>
          <p className="text-sm text-zinc-500">
            We aim to respond to all inquiries within 24 hours.
          </p>
        </div>
      </div>
    </Section>
  );
}
