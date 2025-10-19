import React, { useEffect, useState } from "react";
import heroImage from "./asseets/images/digital_main.png";

export default function Section() {
  const fullText = "Welcome to Nestoric Digital";
  const [displayText, setDisplayText] = useState("");
  const [projects, setProjects] = useState(0);
  const [success, setSuccess] = useState(0);
  const [awards, setAwards] = useState(0);
  const [visibleMessages, setVisibleMessages] = useState([]);

  // Typing animation
  useEffect(() => {
    let index = 0;
    const typing = setInterval(() => {
      setDisplayText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) clearInterval(typing);
    }, 150);
    return () => clearInterval(typing);
  }, []);

  // Chat messages
  const messages = [
    { text: "Hi there! 👋 How can we help you grow your business today?", type: "user" },
    { text: "We offer web development, SEO, and social media marketing solutions!", type: "bot" },
    { text: "Our team specializes in creating responsive websites and effective campaigns.", type: "bot" },
    { text: "Sounds great! How can I get started?", type: "user" },
    { text: "Just click the 'Get Started' button and we’ll take it from there!", type: "bot" },
  ];

  useEffect(() => {
    messages.forEach((msg, i) => {
      setTimeout(() => {
        setVisibleMessages((prev) => [...prev, msg]);
      }, i * 1200);
    });

    const reset = setTimeout(() => {
      setVisibleMessages([]);
    }, messages.length * 1200 + 5000);

    return () => clearTimeout(reset);
     // eslint-disable-next-line
  }, []);

  // Stats animation
  useEffect(() => {
    let proj = 0,
      suc = 0,
      awd = 0;
    const interval = setInterval(() => {
      if (proj < 150) proj += 3;
      if (suc < 98) suc += 2;
      if (awd < 20) awd += 1;

      setProjects(Math.min(proj, 150));
      setSuccess(Math.min(suc, 98));
      setAwards(Math.min(awd, 20));

      if (proj >= 150 && suc >= 98 && awd >= 20) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-gradient-to-r from-white to-blue-500 py-12 px-4 relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

        {/* Left Text */}
        <div className="order-2 md:order-1 flex flex-col justify-center text-center md:text-left space-y-6 px-4 md:px-8 overflow-hidden">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            {displayText}
          </h1>

          <p className="text-gray-800 text-base sm:text-lg max-w-md mx-auto md:mx-0">
            Your partner in web development and digital agency solutions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 justify-items-center md:justify-items-start">
            <button className="px-5 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition shadow-md">
              Get Started
            </button>
            <button className="px-5 py-2 border border-blue-600 text-blue-600 rounded-md font-semibold hover:bg-blue-600 hover:text-white transition shadow-md">
              Learn More
            </button>
          </div>

          {/* Stats */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-white rounded-xl shadow-md p-4">
              <h2 className="text-2xl font-bold text-blue-600">{projects}+</h2>
              <p className="text-gray-700 text-sm mt-1">Projects Completed</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4">
              <h2 className="text-2xl font-bold text-blue-600">{success}%</h2>
              <p className="text-gray-700 text-sm mt-1">Success Rate</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-4">
              <h2 className="text-2xl font-bold text-blue-600">{awards}+</h2>
              <p className="text-gray-700 text-sm mt-1">Awards</p>
            </div>
          </div>
        </div>

        {/* Right Image + Transparent Chat */}
        <div className="order-1 top-4 md:order-2 relative w-full grid place-items-center">
          <div className="relative w-full sm:w-[90%] md:w-full max-w-[600px]">
            <img
              src={heroImage}
              alt="Hero"
              className="w-full max-w-full h-auto rounded-lg shadow-lg object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 grid place-items-end p-4 sm:p-6 bg-black/30 rounded-lg">
              <p className="text-white text-sm sm:text-lg font-semibold mb-2">
                Elevate Your Business Online
              </p>
              <button className="px-5 py-2 bg-white text-blue-600 rounded-md font-semibold hover:bg-blue-600 hover:text-white transition w-32">
                Get Started
              </button>
            </div>

            {/* Transparent Chat Bubbles */}
            <div className="absolute top-4 sm:top-10 right-4 sm:right-10 flex flex-col space-y-2 w-[calc(100%-32px)] sm:w-64">
              {visibleMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`px-3 py-2 rounded-2xl backdrop-blur-md border border-white/20 text-sm shadow-md max-w-full transition-all duration-500 ${
                    msg.type === "user"
                      ? "self-end text-gray-900 bg-white/30 animate-fadeInLeft"
                      : "self-start text-white bg-blue-600/40 animate-fadeInRight"
                  }`}
                  style={{ animationDelay: `${index * 0.3}s` }}
                >
                  {msg.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-16 sm:h-20 md:h-24"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1440 120"
        >
          <path fill="#ffffff" d="M0,40 C480,140 960,0 1440,80 L1440,120 L0,120 Z" />
        </svg>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fadeInLeft {
          0% { opacity: 0; transform: translateX(-20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeInLeft {
          animation: fadeInLeft 0.6s ease forwards;
        }
        .animate-fadeInRight {
          animation: fadeInRight 0.6s ease forwards;
        }
      `}</style>
    </section>
  );
}







