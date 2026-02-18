import React from "react";
import { motion } from "framer-motion";

const DataHandlingSecurity = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="w-full">
      <section className="relative w-full min-h-[50vh] flex items-center bg-gray-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2068&auto=format&fit=crop" 
            alt="Data Security Infrastructure" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.h1 initial="hidden" animate="visible" variants={fadeUp} className="text-4xl md:text-6xl font-bold tracking-tight uppercase">
            Data Handling & Security Statement
          </motion.h1>
        </div>
      </section>

      <section className="py-16 bg-white text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">1. Overview</h2>
            <p className="text-lg text-gray-600">At EdVisionaryTech, we prioritize secure, responsible, and transparent handling of all client and user data. This document outlines our data practices, infrastructure protections, and compliance commitments.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">2. Data Handling Principles</h2>
            <p className="text-lg text-gray-600 mb-4">We follow these core principles:</p>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-1">
              <li>Minimal collection – only what is needed</li>
              <li>Purpose limitation – data is never used outside stated purpose</li>
              <li>Integrity and confidentiality – secure storage and access control</li>
              <li>Transparency – clear communication about our practices</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-950 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">3. Security Infrastructure</h2>
            <p className="text-lg text-gray-300 mb-4">We use industry-standard security measures, including:</p>
            <ul className="list-disc pl-6 text-lg text-gray-300 space-y-1">
              <li>Encrypted data transmission (HTTPS/SSL)</li>
              <li>Secure server environments</li>
              <li>Access-controlled administrative dashboards</li>
              <li>Firewalls & automated threat detection</li>
              <li>Routine vulnerability assessments</li>
            </ul>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">4. Data Access Control</h2>
            <ul className="list-disc pl-6 text-lg text-gray-300 space-y-1">
              <li>Only authorized personnel can access sensitive data</li>
              <li>All access requires authentication</li>
              <li>Activity logs are continuously monitored</li>
              <li>Access is revoked immediately upon role change/termination</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 text-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">5. Data Processing & Storage</h2>
            <p className="text-lg text-gray-600 mb-4">Data may be processed for:</p>
            <ul className="list-disc pl-6 mb-4 text-lg text-gray-600 space-y-1">
              <li>Customer support</li>
              <li>Technical improvements</li>
              <li>Analytics and diagnostics</li>
            </ul>
            <p className="text-lg text-gray-600">Data is stored only in secure and compliant hosting environments.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-700">6. Incident Response</h2>
            <p className="text-lg text-gray-600 mb-4">In case of a security event, we follow strict procedures:</p>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-1">
              <li>Immediate isolation and investigation</li>
              <li>Risk assessment and mitigation</li>
              <li>Notification to affected users (when required by law)</li>
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white border-t border-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">7. Contact</h2>
            <p className="text-lg text-gray-300">For inquiries about data security:<br/>security@edvisionarytech.in</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DataHandlingSecurity;