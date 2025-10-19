import React, { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function About() {
  const features = [
    "End-to-End Solutions – Strategy, Content, Ads & Management in one place.",
    "Industry Expertise – Diversified Industry.",
    "Creative + Data-Driven – Blending engaging storytelling with performance analytics.",
    "Transparent Reporting – Always know how your campaigns are performing.",
    "Result-Oriented Approach – Focused on lead generation, not just rankings.",
    "White-Hat Practices ensuring long-term, sustainable growth.",
    "Creative + Technical Expertise → A perfect balance of design & functionality.",
    "Scalable Solutions → Future-ready platforms with WordPress, PHP & React.",
  ];

  const autoplay = useRef(Autoplay({ delay: 3000, stopOnInteraction: false }));
  const [emblaRef] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      dragFree: false,
      slidesToScroll: 1,
    },
    [autoplay.current]
  );

  return (
    <section className="py-16 px-4 bg-gray-50 relative">
      <div className="container mx-auto text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Why Choose Nestoric Digital?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
          Discover what makes us stand out — combining creativity, strategy, and performance
          to help brands grow sustainably.
        </p>
      </div>

      {/* Embla Carousel for Features */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="
                flex-none
                w-[90%] sm:w-[45%] lg:w-[30%]
                bg-white p-6
                rounded-2xl shadow-md
                text-gray-800
                hover:shadow-2xl transition
                transform hover:-translate-y-1
              "
            >
              <p className="text-sm sm:text-base leading-snug">{feature}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}








