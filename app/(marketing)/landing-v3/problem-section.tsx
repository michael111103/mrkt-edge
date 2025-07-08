import Section from "@/components/landing/section";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpenCheck, Zap, Sparkles } from "lucide-react";
import BlurFade from "@/components/ui/blur-fade";
import { useRef } from "react";
import { useEffect } from "react";
import { useInView } from "framer-motion";
import posthog from "posthog-js";

const problems = [
  {
    title: "Translate Complex Economic Data",
    description:
      "Transform dense economic reports into clear, actionable insights that help you make informed trading decisions.",
    icon: BookOpenCheck,
    gradient: "from-emerald-500/10 via-transparent to-emerald-500/10",
    iconColor: "text-emerald-500 dark:text-emerald-400",
    bgGradient: "from-emerald-600/20 to-emerald-600/20",
  },
  {
    title: "Understand Live News in Milliseconds",
    description:
      "Process breaking market news instantly with AI-powered analysis that keeps you ahead of market movements.",
    icon: Zap,
    gradient: "from-amber-500/10 via-transparent to-amber-500/10",
    iconColor: "text-amber-500 dark:text-amber-400",
    bgGradient: "from-amber-600/20 to-amber-600/20",
  },
  {
    title: "Turn Overwhelming Complexity into Simplicity",
    description:
      "Navigate the intricate world of macroeconomics with clarity through simplified, digestible market insights.",
    icon: Sparkles,
    gradient: "from-sky-500/10 via-transparent to-sky-500/10",
    iconColor: "text-sky-500 dark:text-sky-400",
    bgGradient: "from-sky-600/20 to-sky-600/20",
  },
];

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      posthog.capture("problem_section_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);
  return (
    <Section
      title="Become a Real Trader"
      textCenter={false}
      subtitle={
        <div>
          Real consistency comes from understanding the fundamentals that
          <span className="text-purple-500"> actually move the market.</span>
        </div>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mt-8 sm:mt-12">
        {problems.map((problem, index) => (
          <BlurFade key={index} delay={0.2 + index * 0.2} inView>
            <Card className="relative group h-full overflow-hidden bg-gradient-to-b from-background to-background/80 border border-white/[0.2] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${problem.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />
              <CardContent className="flex h-full flex-col p-6 sm:p-8 relative">
                <div
                  className={`w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 bg-gradient-to-br ${problem.bgGradient} rounded-xl sm:rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 group-hover:rotate-3`}
                >
                  <problem.icon
                    className={`w-6 h-6 sm:w-8 sm:h-8 ${problem.iconColor} transform group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-light mb-2 sm:mb-4 min-h-[48px] sm:min-h-[64px] flex items-center leading-tight">
                  {problem.title}
                </h3>
                <p className="text-muted-foreground/90 leading-relaxed text-base sm:text-md">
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
