import Section from "@/components/landing/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useInView } from "framer-motion";
import posthog from "posthog-js";
import { useEffect } from "react";
import { useRef } from "react";

const faqs = [
  {
    question: "What is MRKT?",
    answer:
      "MRKT is an AI-powered financial market intelligence platform that aggregates and analyzes market data, news, and economic events in real-time to help traders make informed decisions.",
  },
  {
    question: "What edge does MRKT give traders?",
    answer:
      "MRKT delivers five key advantages:\n\n" +
      "• Real-time sentiment analysis that detects market-moving events early\n\n" +
      "• Institutional-grade data consolidation that turns fragmented information into clear insights\n\n" +
      "• AI-powered detection of market anomalies and trends\n\n" +
      "• Automated monitoring of global economic events and central bank communications\n\n" +
      "• Cross-market analysis that identifies opportunities across multiple asset classes",
  },
  {
    question: "Who is MRKT designed for?",
    answer:
      "MRKT is designed for traders, investors, and financial professionals who need real-time market insights, from beginners to experienced traders. It's a great tool for anyone who wants to stay ahead of the curve and make smarter decisions.",
  },
  {
    question: "What is MRKT's mission?",
    answer:
      "Our mission is to democratize financial market intelligence by providing retail traders with institutional-grade tools and data at an accessible price point. We believe that sophisticated market analysis shouldn't be confined to Wall Street terminals. Through cutting-edge AI technology, we're leveling the playing field and empowering individual traders with the same quality of real-time insights that were previously available only to large financial institutions.",
  },
  {
    question: "What types of AI models does your platform use?",
    answer:
      "Our proprietary AI models are extensively fine-tuned on decades of global financial market data, central bank communications, and economic events. These specialized models understand complex market dynamics, financial terminology, and the intricate relationships between different market catalysts. This deep financial expertise allows our AI to deliver institutional-grade analysis that goes far beyond generic language models.",
  },
  {
    question: "What kind of support do you offer?",
    answer:
      "We provide support through email, and are active on social media. Enterprise customers also get dedicated account managers.",
  },
  {
    question: "Can I cancel my subscription anytime?",
    answer:
      "Yes, you can cancel your subscription at any time with no questions asked. We believe in the value of our platform and don't believe in locking customers into long-term contracts. Your subscription will remain active until the end of your current billing period, and you won't be charged again after cancellation.",
  },
  {
    question: "Do you provide refunds or exchanges?",
    answer:
      "All sales are final, and we do not offer refunds. We encourage users to carefully review our features, try our demo if available, and read our documentation before making a purchase. This policy helps us maintain competitive pricing and invest in continuous platform improvements.",
  },
];

export default function FAQSectionV2() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      posthog.capture("faq_section_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);
  return (
    <Section title="FAQ" subtitle="Frequently Asked Questions">
      <div className="mx-auto max-w-2xl mt-12" ref={ref}>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-medium">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer.includes("•") ? (
                  <div className="space-y-2 py-2">
                    {faq.answer.split("\n\n").map((item, i) => (
                      <p key={i} className="leading-relaxed text-md">
                        {item}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="leading-relaxed text-md">{faq.answer}</p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
