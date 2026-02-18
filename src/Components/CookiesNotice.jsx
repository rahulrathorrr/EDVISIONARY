import React from "react";
import { motion } from "framer-motion";

const CookiesNotice = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full">
      <section className="relative w-full min-h-[50vh] flex items-center bg-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop" 
            alt="Digital Notice Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tight uppercase">
            Cookies Notice
          </motion.h1>
        </div>
      </section>

      <section className="py-16 bg-white text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">1. What Are Cookies?</h2>
            <p className="text-lg text-gray-600">Cookies are small text files stored on your device to improve user experience, website performance, and personalized interactions.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">2. Types of Cookies We Use</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">Essential Cookies</h3>
                <p className="text-lg text-gray-600">Needed for website functionality and secure browsing.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Analytics Cookies</h3>
                <p className="text-lg text-gray-600">Help us understand user behavior to improve the site.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Preference Cookies</h3>
                <p className="text-lg text-gray-600">Remember user selections and settings.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Marketing/Tracking Cookies</h3>
                <p className="text-lg text-gray-600">Used to optimize content and measure engagement (never sold to third parties).</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-950 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">3. Why We Use Cookies</h2>
            <ul className="list-disc pl-6 text-lg text-gray-300 space-y-1">
              <li>Improve site navigation</li>
              <li>Track performance metrics</li>
              <li>Personalize content</li>
              <li>Enhance security</li>
              <li>Provide better service experiences</li>
            </ul>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">4. Managing Cookies</h2>
            <p className="text-lg text-gray-300 mb-4">You may modify your cookie preferences through your browser settings:</p>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-300 space-y-1">
              <li>Block all cookies</li>
              <li>Allow essential cookies only</li>
              <li>Delete previously stored cookies</li>
            </ul>
            <p className="text-lg text-gray-300">However, disabling certain cookies may affect website functionality.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 text-gray-900 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">5. Contact</h2>
            <p className="text-lg text-gray-600">For questions regarding cookie practices:<br/>cookies@edvisionarytech.in</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CookiesNotice;