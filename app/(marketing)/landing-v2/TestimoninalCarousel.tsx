import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, ShieldCheck } from "lucide-react";
import { clipText, timeAgoFromDate } from "@/lib/utils";
import posthog from "posthog-js";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Karan Uppal",
    location: "Canada",
    image:
      "https://user-images.trustpilot.com/674f8d7cf099e0607c785c02/73x73.png",
    title: "A Must-Have for Forex Traders!",
    testimonial:
      "This AI-powered platform has been a true game-changer for my trading. It provides real-time updates on market moving news & intelligently analyzes how each event impacts the market. The best part? It saves time by consolidating everything into one site. The insights are clear, actionable, and help me make faster, more informed decisions. If you're serious about forex trading, this tool is essential. I highly recommend!",
    rating: 5,
    date: timeAgoFromDate("2024-12-04"),
    url: "https://ca.trustpilot.com/reviews/674f8da7066c0081620bfdba",
    verified: true,
  },
  {
    id: 2,
    name: "Adel Darvish",
    location: "United States",
    image: "/placeholder.svg?height=40&width=40&query=professional man in suit",
    title: "Hands down the best Financial Information Tool!",
    testimonial:
      "Been in the trading space for about 4 yrs and always scrambling to find data/fundamental sentiment from multiple reports and sites. Once I heard of MRKT and did a test run, oh boy I was absolutely in awe to find everything in one place!! No more wasting time scrambling for information and miss a move cause of it! I see instant results in my journal due to faster execution. MRKT AI gives me everything within seconds of release. Couldn't be happier and richer!!",
    rating: 5,
    url: "https://ca.trustpilot.com/reviews/6818bf9f5a4f698cd41308c3",
    date: timeAgoFromDate("2025-05-01"),
    verified: true,
  },
  {
    id: 3,
    name: "Vigneshwar Srinivasan",
    location: "U.A.E",
    image:
      "/placeholder.svg?height=40&width=40&query=professional woman with glasses",
    title: "GAME CHANGER",
    url: "https://ca.trustpilot.com/reviews/674ed9ca6ba232c3859a53ce",
    testimonial:
      "This platform is a game changer in terms of Market headlines, economic calendar and the analysis behind all the economical data. Gives you full insight of event overview, market analysis, expectations and risks involved. Gives you live headlines in in real time to understand news headlines. The user interface is super convenient and friendly. Best part? Gives you insight with the help of AI. Everything you need in on 1 website. Truly a game changer.",
    rating: 5,
    date: timeAgoFromDate("2024-03-12"),
    verified: true,
  },
  {
    id: 4,
    name: "JAlil Halime",
    location: "UZ",
    title: "I've had an outstanding experience with MRKT!",
    image:
      "https://user-images.trustpilot.com/640037c2861a8800125f1001/73x73.png",
    testimonial:
      "I've had an outstanding experience with MRKT! The platform provides accurate, real-time insights, helping me make informed decisions with confidence. The beautiful UI , comprehensive analytics, make it a top-tier choice for anyone looking to optimize their trading. Highly recommended",
    rating: 5,
    date: timeAgoFromDate("2025-05-22"),
    url: "https://ca.trustpilot.com/reviews/682f0fb447afbc3f08511bb1",
    verified: true,
  },
  {
    id: 5,
    name: "Ryan Blainey",
    location: "Canada",
    image: "",
    testimonial:
      "Great tool with great features. If you are a serious trader this is a great tool for your arsenal.",
    rating: 5,
    url: "https://ca.trustpilot.com/reviews/67e3c69381b781b755080b64",
    date: timeAgoFromDate("2025-05-26"),
    verified: true,
  },
  {
    id: 6,
    name: "Ruan",
    location: "ZA",
    title: "The tools I could only wish I had as a newbie trader",
    testimonial:
      "The experience with the platform has been great. What is really great to see is the fact that the owner is super hands on and super agile with their approach. Always looking at smarter ways to cut the endless hours of time spend on research and automating the key fundamentals as well as tailored dashboards to help you gain an informative edge in the market. I look forward to the updates they have lined up going forward. The AI integration is great for getting a better understanding of the technical terms and jargon of the “economic politics” that distorts the sentiment of the market.",
    rating: 4,
    url: "https://ca.trustpilot.com/reviews/67e3c69381b781b755080b64",
    date: timeAgoFromDate("2025-03-26"),
    verified: true,
  },
];

export default function TestimonialCarousel() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      posthog.capture("testimonials_viewed", {
        once: true,
        variant: posthog.get_property("homepage_variant"),
      });
    }
  }, [isInView]);
  return (
    <div
      id="testimonials"
      ref={ref}
      className="w-full max-w-6xl mx-auto px-4 py-8 bg-black pt-24"
    >
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center space-x-2"></div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">
          What our customers are saying
        </h2>
        <p className="text-gray-300 mb-2">on</p>
        <div className="flex items-center justify-center space-x-2">
          <Star className="h-5 w-5 text-[#00B67A] fill-[#00B67A]" />
          <span className="text-xl font-bold text-[#00B67A]">Trustpilot</span>
        </div>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {testimonials.map((testimonial) => (
            <CarouselItem
              key={testimonial.id}
              className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3"
            >
              <Card
                onClick={() => {
                  window.open(testimonial.url, "_blank");
                }}
                className="h-full cursor-pointer bg-black border border-gray-800 shadow-lg hover:shadow-xl hover:border-gray-700 transition-all"
              >
                <CardContent className="p-6 flex flex-col h-full">
                  {/* Star Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < testimonial.rating
                            ? "text-[#8b5cf6] fill-[#8b5cf6]"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-400">
                      {testimonial.date}
                    </span>
                  </div>

                  {/* Review Title */}
                  <h3 className="text-white font-semibold text-base mb-3 leading-tight">
                    {testimonial.title}
                  </h3>

                  {/* Review Text */}
                  <blockquote className="text-gray-200 mb-6 flex-grow leading-relaxed text-sm">
                    {clipText(testimonial.testimonial, 140)}
                  </blockquote>

                  {/* Customer Info */}
                  <div className="flex items-center space-x-3 mt-auto">
                    <Avatar className="h-10 w-10">
                      <AvatarImage
                        src={testimonial.image || "/placeholder.svg"}
                        alt={testimonial.name}
                      />
                      <AvatarFallback className="bg-gray-800 text-gray-300 text-sm border border-gray-700">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-white text-sm">
                          {testimonial.name}
                        </span>
                        {testimonial.verified && (
                          <ShieldCheck className="h-3 w-3 text-[#00B67A]" />
                        )}
                      </div>
                      <div className="text-xs text-gray-400">
                        {testimonial.location}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex border-gray-700 bg-black hover:bg-gray-700 text-white" />
        <CarouselNext className="hidden md:flex border-gray-700 bg-black hover:bg-gray-700 text-white" />
      </Carousel>
    </div>
  );
}
