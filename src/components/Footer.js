import React from "react";

export default function Footer() {
  return (
    <footer className="relative bg-gray-900 text-gray-300 pt-20 pb-12 px-4 overflow-hidden">
      {/* Curved Wave at Top */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180">
        <svg
          viewBox="0 0 1440 320"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-24"
        >
          <path
            fill="#111827"  // matches the dark gray footer background
            fillOpacity="1"
            d="M0,64L60,74.7C120,85,240,107,360,117.3C480,128,600,128,720,133.3C840,139,960,149,1080,138.7C1200,128,1320,96,1380,80L1440,64L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          ></path>
        </svg>
      </div>

      {/* Footer Content */}
      <div className="relative container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About / Company Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Nestoric Digital</h3>
          <p>
            Delivering impactful digital experiences across SEO, social media,
            web development, and lead generation. Driving growth and building
            trust.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "About", "Service", "Contact", "Privacy Policy"].map(
              (link, idx) => (
                <li key={idx}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s/g, "")}`}
                    className="hover:text-blue-500 transition"
                  >
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white">Contact</h3>
          <p>
            Email:{" "}
            <a
              href="mailto:info@nestoricdigital.com"
              className="hover:text-blue-500 transition"
            >
              info@nestoricdigital.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a
              href="tel:+916361985560"
              className="hover:text-blue-500 transition"
            >
              +91 6361985560
            </a>
          </p>
          <p>
            Location: 786, 9th A Main Rd, Stage 2, Hoysala Nagar, Indiranagar,
            Bangalore, Karnataka 560038
          </p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm relative">
        © 2025 Nestoric Digital. All Rights Reserved.
      </div>
    </footer>
  );
}
