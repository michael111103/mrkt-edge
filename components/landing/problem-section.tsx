import Section from "@/components/landing/section";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Brain, Shield, Zap } from "lucide-react";
import { BlurFade } from "../magicui/blur-fade";

const problems = [
  {
    title: "Complex Economic Reports",
    description:
      "Retail traders struggle to decipher lengthy and jargon-filled economic reports, missing the key drivers behind market moves.",
    icon: Shield,
  },
  {
    title: "Misinterpreting Market Events",
    description:
      "Retail traders often misinterpret the impact of events like central bank decisions, leading to poorly timed trades and missed opportunities.",
    icon: AlertTriangle,
  },
  {
    title: "Overwhelming Complexity",
    description:
      "Macroeconomics involves layers of data and analysis that overwhelm traders who lack specialized knowledge or resources.",
    icon: Brain,
  },
];

export default function ProblemSection() {
  return (
    <Section
      title="Problem"
      subtitle="Understanding Market-Driving Catalysts Shouldn’t Be This Hard."
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {problems.map((problem, index) => (
          <BlurFade key={index} delay={0.2 + index * 0.2} inView>
            <Card className="bg-background border-none shadow-none">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <problem.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">{problem.title}</h3>
                <p className="text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}
