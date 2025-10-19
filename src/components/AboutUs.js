import React from "react";
import aboutImg from "./asseets/images/d_aboutus_img.png"; // Replace with your actual image path

export default function AboutUs() {
  return (
       <section className="py-16 px-4 bg-white">
      <div className="container mx-auto flex flex-col md:flex-row items-center md:space-x-10">

        {/* Left: Image with Mask */}
        <div className="md:w-1/2 mb-8 md:mb-0 relative group">
          {/* Image */}
          <img
            src={aboutImg}
            alt="About Nestoric Digital"
            className="w-full h-auto rounded-2xl shadow-lg object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Mask Overlay */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/60 via-blue-900/20 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500"></div>

          {/* Text Overlay (Optional) */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
            <h3 className="text-xl font-semibold mb-1">Empowering Digital Growth</h3>
            <p className="text-sm text-gray-200">
              Transforming ideas into impactful digital experiences.
            </p>
          </div>

          {/* Decorative Glow */}
          <div className="absolute -bottom-5 -right-5 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-70"></div>
        </div>

        {/* Right: Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h2 className="text-4xl font-bold text-gray-800 leading-snug">
            About <span className="text-blue-600">Nestoric Digital</span>
          </h2>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            At Nestoric Digital, we specialize in helping brands establish a powerful online presence.
            Our team blends creativity, technology, and strategy to deliver impactful results through
            SEO, social media marketing, web development, and performance campaigns.
          </p>
          <p className="text-gray-600 text-sm md:text-base">
            Whether you're a startup or a large enterprise, we craft tailored digital solutions that
            accelerate growth, enhance engagement, and drive measurable success.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            <button className="px-6 py-3 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 transition transform hover:scale-105">
              Learn More
            </button>
            <button className="px-6 py-3 rounded-md border border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition transform hover:scale-105">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
