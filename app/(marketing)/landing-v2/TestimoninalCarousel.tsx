import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Shield, ShieldCheck } from "lucide-react";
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
    name: "Emily Rodriguez",
    location: "United Kingdom",
    image:
      "/placeholder.svg?height=40&width=40&query=professional woman with glasses",
    title: "Hands down the best Financial Information Tool!",
    testimonial:
      "Game changer for our business. Easy to use, reliable, and the results speak for themselves. Our productivity has increased dramatically.",
    rating: 5,
    date: "3 days ago",
    verified: true,
  },
  {
    id: 4,
    name: "David Thompson",
    location: "Australia",
    image:
      "/placeholder.svg?height=40&width=40&query=professional man with beard",
    testimonial:
      "Fantastic product with excellent customer support. The implementation was smooth and we saw immediate improvements in our workflow.",
    rating: 4,
    date: "5 days ago",
    verified: true,
  },
  {
    id: 5,
    name: "Lisa Wang",
    location: "Singapore",
    image: "/placeholder.svg?height=40&width=40&query=professional asian woman",
    testimonial:
      "Very impressed with the quality and reliability. The team went above and beyond to ensure our success. Couldn't be happier!",
    rating: 5,
    date: "1 week ago",
    verified: true,
  },
  {
    id: 6,
    name: "James Miller",
    location: "Germany",
    image: "/placeholder.svg?height=40&width=40&query=professional man smiling",
    testimonial:
      "Excellent value for money. The features are comprehensive and the user experience is seamless. Highly recommend to other businesses.",
    rating: 5,
    date: "4 days ago",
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
