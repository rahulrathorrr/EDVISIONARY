import React from "react";
import { motion } from "framer-motion";

const PrivacyPolicy = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[50vh] flex items-center bg-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2070&auto=format&fit=crop" 
            alt="Privacy Concept" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tight uppercase">
            Privacy Policy
          </motion.h1>
        </div>
      </section>

      {/* Light Theme Block */}
      <section className="py-16 bg-white text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">1. Introduction</h2>
            <p className="text-lg text-gray-600 mb-4">Welcome to EdVisionaryTech (referred to as “we”, “our”, or “us”). This Privacy Policy explains how we collect, use, store, and protect your personal information when you interact with our website edvisionarytech.in, our services, and any associated digital platforms.</p>
            <p className="text-lg text-gray-600 mb-4">By accessing our site or using our services, you agree to the practices described in this Privacy Policy.</p>
            <p className="text-lg text-gray-600">If you have any questions, feel free to contact us at:<br/>support@edvisionarytech.in</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">2. Information We Collect</h2>
            <h3 className="text-xl font-semibold mb-2">a. Information You Provide</h3>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-600 space-y-1">
              <li>Full name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Business/company information</li>
              <li>Support or inquiry messages</li>
              <li>Uploaded documents (where applicable)</li>
            </ul>
            <h3 className="text-xl font-semibold mb-2">b. Information Collected Automatically</h3>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-600 space-y-1">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Cookies and tracking data</li>
              <li>Page interactions and visit history</li>
              <li>Referring URLs</li>
            </ul>
            <h3 className="text-xl font-semibold mb-2">c. Information From Third Parties</h3>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-1">
              <li>Analytics providers</li>
              <li>Marketing and advertising platforms (limited to aggregated insights)</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Dark Theme Block */}
      <section className="py-16 bg-gray-950 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">3. How We Use Your Information</h2>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-300 space-y-1">
              <li>To provide and improve our services</li>
              <li>To respond to inquiries and support requests</li>
              <li>To personalize website experience</li>
              <li>To enhance website performance & security</li>
              <li>For internal analytics and service optimization</li>
              <li>To comply with legal and regulatory requirements</li>
            </ul>
            <p className="text-lg text-gray-300">We never sell your personal data to third parties.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">4. Data Sharing</h2>
            <p className="text-lg text-gray-300 mb-4">We may share data only with:</p>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-300 space-y-1">
              <li>Verified technology vendors</li>
              <li>Secure analytics platforms</li>
              <li>Hosting and infrastructure providers</li>
              <li>Legal authorities if required by law</li>
            </ul>
            <p className="text-lg text-gray-300">All partners are bound by strict confidentiality and data-protection standards.</p>
          </motion.div>
        </div>
      </section>

      {/* Light Theme Block */}
      <section className="py-16 bg-gray-50 text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">5. Data Storage & Retention</h2>
            <p className="text-lg text-gray-600 mb-4">We retain personal information only as long as necessary to:</p>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-1">
              <li>Fulfill service requirements</li>
              <li>Maintain security logs</li>
              <li>Comply with legal obligations</li>
            </ul>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">6. Your Rights</h2>
            <p className="text-lg text-gray-600 mb-4">Depending on your region, you may have the right to:</p>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-600 space-y-1">
              <li>Access your personal data</li>
              <li>Request correction or deletion</li>
              <li>Withdraw consent</li>
              <li>Request data portability</li>
              <li>Restrict certain processing activities</li>
            </ul>
            <p className="text-lg text-gray-600">To request these actions: privacy@edvisionarytech.in</p>
          </motion.div>
        </div>
      </section>

      {/* Dark Theme Block */}
      <section className="py-16 bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">7. Children’s Privacy</h2>
            <p className="text-lg text-gray-300">Our website and services are not intended for users under 16 years old.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">8. Updates to This Policy</h2>
            <p className="text-lg text-gray-300">We may update this Privacy Policy occasionally. Updates will be posted on this page with a revised “Last Updated” date.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;