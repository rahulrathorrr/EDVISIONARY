import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Left Column */}
          <div className="md:col-span-5 space-y-6">

            {/* Logo + Company Name */}
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src={logo}
                alt="logo"
                className="h-10 w-auto object-contain"
              />

              <span className="font-extrabold text-2xl tracking-tight text-white group-hover:text-blue-500 transition-colors">
                EDVISIONARY TECHNOLOGIES
              </span>
            </Link>

            {/* Address */}
            <div className="space-y-2 mt-4 text-gray-400">
              <p className="font-medium text-gray-300">Address:</p>

              <p className="leading-relaxed">
                No.09, 1st Floor, Byraveshwarnagar, Nagarabhavi Road,<br />
                Nagarabhavi, Bangalore North,<br />
                Karnataka, India, 560072.
              </p>
            </div>

            {/* Email */}
            <div className="space-y-2 pt-2">
              <p className="font-medium text-gray-300">Email Support:</p>

              <a
                href="mailto:support@edvisionarytech.in"
                className="hover:text-blue-500 transition-colors"
              >
                support@edvisionarytech.in
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Company", path: "/company" },
                { name: "Products", path: "/products" },
                { name: "Solutions & Services", path: "/solutions-services" },
                { name: "Research & AI Approach", path: "/research-ai" },
                { name: "Careers", path: "/careers" },
                { name: "Contact", path: "/contact" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Pages */}
          <div className="md:col-span-4 space-y-6">
            <h3 className="text-lg font-bold text-white uppercase tracking-wider">
              Legal Pages
            </h3>

            <ul className="space-y-3">
              {[
                { name: "Privacy Policy", path: "/privacy-policy" },
                { name: "Terms of Use", path: "/terms-of-use" },
                { name: "Data Handling & Security Statement", path: "/data-handling-security" },
                { name: "Cookies Notice", path: "/cookies-notice" }
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between items-center">

          <p className="text-sm text-gray-500">
            © {currentYear} EDVISIONARY TECHNOLOGIES PRIVATE LIMITED. All rights reserved.
          </p>

          <p className="text-sm text-gray-500 mt-2 md:mt-0">
            Designing the Next Generation of Practical, Intelligent Software.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
