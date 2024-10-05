"use client";

import { faInstagram, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PlayCircleIcon } from "@heroicons/react/24/solid";
import { useInView } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import { useRef } from "react";
import { BorderBeam } from "../magicui/border-beam";
import { Button } from "../ui/button";

const IntroSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      <section
        id="hero"
        className="relative mx-auto mt-32 max-w-[80rem] px-6 text-center md:px-8"
      >
        <h1 className="bg-gradient-to-br dark:from-white from-black from-30% dark:to-white/40 to-black/40 bg-clip-text py-6 text-7xl font-medium leading-none tracking-tight text-transparent text-balance sm:text-6xl md:text-7xl lg:text-8xl translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          MRKT
        </h1>
        <p className="mb-8 text-2xl tracking-tight text-gray-400 md:text-2xl text-balance translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          All the Financial Data You Need in One Place.
        </p>
        <a href="https://tally.so/r/nrlRgl" target="_blank">
          <Button className="translate-y-[-1rem] text-md p-5 animate-fade-in gap-1 rounded-lg text-black opacity-0 ease-in-out [--animation-delay:600ms]">
            <span>Join Waitlist</span>
            <ArrowRightIcon className="ml-1 size-4 transition-transform duration-300 ease-in-out group-hover:translate-x-1" />
          </Button>
        </a>
        <div className="space-x-8 transition-all mt-8 ease-in group gap-1 translate-y-[-1rem] animate-fade-in opacity-0">
          <a href="https://twitter.com/mrkt_ai" target="_blank">
            <FontAwesomeIcon
              icon={faXTwitter}
              size="3x"
              className="hover:scale-125"
            />
          </a>
          <a href="https://instagram.com/mrkt_ai" target="_blank">
            <FontAwesomeIcon
              icon={faInstagram}
              size="3x"
              className="hover:scale-125"
            />
          </a>
        </div>
        <div
          ref={ref}
          className="relative mt-[4rem] animate-fade-up opacity-0 [--animation-delay:400ms] [perspective:2000px] after:absolute after:inset-0 after:z-50 after:[background:linear-gradient(to_top,hsl(var(--background))_30%,transparent)]"
        >
          <div
            className={`rounded-xl border border-white/10 bg-white bg-opacity-[0.01] before:absolute before:bottom-1/2 before:left-0 before:top-0 before:h-full before:w-full before:opacity-0 before:[filter:blur(140px)] before:[background-image:linear-gradient(to_bottom,var(--color-one),var(--color-one),transparent_40%)] ${
              inView ? "before:animate-image-glow" : ""
            }`}
          >
            <BorderBeam
              size={200}
              duration={12}
              delay={11}
              colorFrom="var(--color-one)"
              colorTo="var(--color-two)"
            />

            <div className="relative">
              <img
                src="/dashboard.png"
                alt="Hero Image"
                className="hidden relative w-full h-full rounded-[inherit] border object-contain dark:block"
              />
              <img
                src="/hero-light.png"
                alt="Hero Image"
                className="block relative w-full h-full rounded-[inherit] border object-contain dark:hidden"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <PlayCircleIcon className="w-16 h-16 text-white opacity-80 hover:opacity-100 transition-opacity cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default IntroSection;
