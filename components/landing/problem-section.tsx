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
            <Card className="relative group h-full overflow-hidden bg-gradient-to-b from-background to-background/80 border border-white/[0.2] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-transparent to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="flex h-full flex-col p-8 relative">
                <div className="w-14 h-14 mb-5 bg-gradient-to-br from-violet-600/20 to-indigo-600/20 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  <problem.icon className="w-7 h-7 text-violet-600 dark:text-violet-400" />
                </div>
                <h3 className="text-2xl font-semibold mb-5 min-h-[64px] flex items-center">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground/90 leading-relaxed text-lg">
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}
