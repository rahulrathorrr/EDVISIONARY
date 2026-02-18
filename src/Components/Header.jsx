import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm text-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo + Company Name */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 flex-shrink-0 z-10"
          >
            <Link to="/" className="flex items-center gap-3">

              <img
                src={logo}
                alt="logo"
                className="h-11 w-auto object-contain"
              />

              <span className="font-extrabold text-xl md:text-2xl tracking-tight hover:text-blue-600 transition-colors">
                EDVISIONARY TECHNOLOGIES
              </span>

            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex space-x-6 items-center justify-end w-full">

            {[
              { name: "Home", path: "/" },
              { name: "Company", path: "/company" },
              { name: "Products", path: "/products" },
              { name: "Solutions & Services", path: "/solutions-services" },
              { name: "Research & AI Approach", path: "/research-ai" },
              { name: "Careers", path: "/careers" },
              { name: "Contact", path: "/contact" }
            ].map((item, index) => (
              <motion.div
                key={item.name}
                variants={navItemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link
                  to={item.path}
                  className="hover:text-blue-600 font-medium whitespace-nowrap transition-colors text-sm"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}

            {/* Legal Dropdown */}
            <motion.div
              className="relative"
              variants={navItemVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.7, duration: 0.5 }}
              onMouseEnter={() => setIsLegalOpen(true)}
              onMouseLeave={() => setIsLegalOpen(false)}
            >
              <button className="flex items-center hover:text-blue-600 font-medium transition-colors text-sm whitespace-nowrap">
                Legal Pages <ChevronDown className="ml-1 w-4 h-4" />
              </button>

              <AnimatePresence>
                {isLegalOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-64 bg-white border border-gray-100 shadow-lg rounded-md overflow-hidden"
                  >
                    <div className="py-2 flex flex-col">
                      <Link to="/privacy-policy" className="px-4 py-2 hover:bg-gray-50 text-sm">
                        Privacy Policy
                      </Link>
                      <Link to="/terms-of-use" className="px-4 py-2 hover:bg-gray-50 text-sm">
                        Terms of Use
                      </Link>
                      <Link to="/data-handling-security" className="px-4 py-2 hover:bg-gray-50 text-sm">
                        Data Handling & Security Statement
                      </Link>
                      <Link to="/cookies-notice" className="px-4 py-2 hover:bg-gray-50 text-sm">
                        Cookies Notice
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </nav>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-900 focus:outline-none"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="xl:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">

              <Link to="/" className="block py-2 hover:text-blue-600">Home</Link>
              <Link to="/company" className="block py-2 hover:text-blue-600">Company</Link>
              <Link to="/products" className="block py-2 hover:text-blue-600">Products</Link>
              <Link to="/solutions-services" className="block py-2 hover:text-blue-600">Solutions & Services</Link>
              <Link to="/research-ai" className="block py-2 hover:text-blue-600">Research & AI Approach</Link>
              <Link to="/careers" className="block py-2 hover:text-blue-600">Careers</Link>
              <Link to="/contact" className="block py-2 hover:text-blue-600">Contact</Link>

              <div className="pt-4 pb-2 font-bold border-t mt-2">
                Legal Pages
              </div>

              <Link to="/privacy-policy" className="block py-2 pl-4 text-gray-600 hover:text-blue-600">
                Privacy Policy
              </Link>
              <Link to="/terms-of-use" className="block py-2 pl-4 text-gray-600 hover:text-blue-600">
                Terms of Use
              </Link>
              <Link to="/data-handling-security" className="block py-2 pl-4 text-gray-600 hover:text-blue-600">
                Data Handling & Security Statement
              </Link>
              <Link to="/cookies-notice" className="block py-2 pl-4 text-gray-600 hover:text-blue-600">
                Cookies Notice
              </Link>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Header;
