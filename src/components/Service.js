import React, { useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import smm from "./asseets/images/social_media_marketing.png";
import web_Dep from "./asseets/images/web_D.png";
import seoImg from "./asseets/images/seo_op.png";
import orm from "./asseets/images/orm.png";
import perMan from "./asseets/images/performance_ma.png";

export default function ServiceEmbla() {
  const services = [
    {
      title: "Social Media Marketing",
      description:
        "Engage your audience and grow your brand with targeted campaigns.",
      image: smm,
    },
    {
      title: "Web Development",
      description: "Build responsive and scalable websites for your business.",
      image: web_Dep,
    },
    {
      title: "SEO Optimization",
      description: "Improve your search rankings and increase organic traffic.",
      image: seoImg,
    },
    {
      title: "Online Reputation Management",
      description: "Create engaging content to connect with your audience.",
      image: orm,
    },
    {
      title: "Performance Marketing",
      description: "Turn visitors into leads with targeted campaigns.",
      image: perMan,
    },
  ];

  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  const [emblaRef] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: false },
    [autoplay.current]
  );

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto text-center mb-10">
        <h2 className="text-4xl font-bold text-gray-800">Service Overview</h2>
        <p className="text-gray-600 mt-2">
          Explore how Nestoric Digital helps brands grow.
        </p>
      </div>

      {/* Embla Carousel */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex-none 
                         w-[90%] sm:w-[48%] lg:w-[32%] 
                         relative rounded-2xl overflow-hidden 
                         shadow-lg group cursor-pointer transition-all"
            >
              {/* Service Image */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-2xl font-bold text-white mb-2 animate-fadeInUp text-center px-4">
                  {service.title}
                </h3>
                <p className="text-gray-200 text-sm px-4 text-center animate-fadeInUp delay-150">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
