import React from "react";
import { motion } from "framer-motion";

const TermsOfUse = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full">
      <section className="relative w-full min-h-[50vh] flex items-center bg-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2070&auto=format&fit=crop" 
            alt="Terms and Legal" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tight uppercase">
            Terms of Use
          </motion.h1>
        </div>
      </section>

      <section className="py-16 bg-white text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">1. Acceptance of Terms</h2>
            <p className="text-lg text-gray-600">By accessing the website edvisionarytech.in, you agree to these Terms of Use and all applicable laws. If you do not agree, you should discontinue using the website.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">2. Use of Website</h2>
            <p className="text-lg text-gray-600 mb-4">Users agree not to:</p>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-1">
              <li>Misuse or attempt unauthorized access</li>
              <li>Copy, distribute, or resell website content</li>
              <li>Disrupt website performance or security</li>
              <li>Collect data without consent</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-950 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">3. Intellectual Property</h2>
            <p className="text-lg text-gray-300">All content-including text, graphics, logos, design layouts, and digital assets-is the exclusive property of EdVisionaryTech. Unauthorized reproduction is strictly prohibited.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">4. Service Descriptions</h2>
            <p className="text-lg text-gray-300 mb-4">We aim to keep all service information accurate. However, we reserve the right to:</p>
            <ul className="list-disc pl-6 text-lg text-gray-300 space-y-1">
              <li>Update offerings at any time</li>
              <li>Modify content, features, or processes</li>
              <li>Correct unintentional errors</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">5. Third-Party Links</h2>
            <p className="text-lg text-gray-600">Our site may include third-party links. We are not responsible for their content, policies, or security standards.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">6. Limitation of Liability</h2>
            <p className="text-lg text-gray-600 mb-4">EdVisionaryTech is not liable for:</p>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-1">
              <li>Website downtime</li>
              <li>Data loss due to external attacks</li>
              <li>User-generated errors</li>
              <li>Third-party service disruptions</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">7. Termination</h2>
            <p className="text-lg text-gray-300">We reserve the right to restrict or terminate access for any user violating these terms.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">8. Contact</h2>
            <p className="text-lg text-gray-300">For concerns about these Terms:<br/>legal@edvisionarytech.in</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;