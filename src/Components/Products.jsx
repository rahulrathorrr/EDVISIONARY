import React from "react";
import { motion } from "framer-motion";

const Products = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="w-full">
      {/* --- HERO SECTION (Dark Theme) --- */}
      <section className="relative w-full min-h-[75vh] flex items-center bg-gray-950 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" 
            alt="Technology Microchips and Connections" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div 
            className="max-w-4xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              variants={fadeUp}
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight"
            >
              FULL PROFESSIONAL PRODUCT DESCRIPTIONS
            </motion.h1>

            <motion.p 
              variants={fadeUp}
              className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed"
            >
              Below are deeply elaborated product sections, designed for credibility and technical seriousness.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* --- EDFLOW SECTION (Light Theme) --- */}
      <section className="py-24 bg-white text-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-blue-700">
                EdFlow: Workflow Orchestration & Automation Engine
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Purpose</h3>
                <p className="text-lg text-gray-600 mb-2">Many workflows remain manual - approvals, reporting, documentation, data transfers.</p>
                <p className="text-lg text-gray-600 font-medium">EdFlow converts repetitive operations into structured, automated sequences.</p>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Key Components</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>Visual Workflow Designer: Create rule-based logic without rewriting systems</li>
                  <li>Human-in-the-loop Controls: Automation with checkpoints</li>
                  <li>Event Triggers: Data events, time triggers, or user actions</li>
                  <li>AI-Assisted Steps: Summaries, formatting, extraction, interpretation</li>
                  <li>Audit Layer: Track every automated action transparently</li>
                </ul>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Ideal Use Cases</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>Daily operations processing</li>
                  <li>Multistep business approvals</li>
                  <li>Document-driven workflows</li>
                  <li>Compliance documentation</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[500px] rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" 
                alt="Workflow Automation Dashboard" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- INSIGHTGRID SECTION (Dark Theme) --- */}
      <section className="py-24 bg-gray-950 text-white border-t border-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
            >
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
                alt="Data Visibility Dashboard" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-1 lg:order-2 space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-green-400">
                InsightGrid: Unified Business Visibility Dashboard
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3 text-white">Purpose</h3>
                <p className="text-lg text-gray-400 mb-2">Small and mid-sized teams often depend on multiple tools that don't talk to each other.</p>
                <p className="text-lg text-gray-300 font-medium">InsightGrid unifies scattered information into one command center.</p>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3 text-white">Core Features</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400">
                  <li>Data aggregation from various internal tools</li>
                  <li>Simplified metric boards</li>
                  <li>Trend identification</li>
                  <li>Operational anomaly detection</li>
                  <li>Role-based dashboards</li>
                </ul>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3 text-white">Who Benefits</h3>
                <p className="text-lg text-gray-400">Teams needing clear visibility over sales, support, operations, or project progression.</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- TEXTSENSE ENGINE SECTION (Light Theme) --- */}
      <section className="py-24 bg-gray-50 text-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-yellow-500">
                TextSense Engine: AI-Powered Text Structuring Layer
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Purpose</h3>
                <p className="text-lg text-gray-600 mb-2">Organizations handle large volumes of text information - forms, emails, logs, tickets.</p>
                <p className="text-lg text-gray-800 font-medium">TextSense turns raw text into structured, machine-usable data.</p>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Capabilities</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>Entity recognition</li>
                  <li>Keyword maps</li>
                  <li>Classification logic</li>
                  <li>Pattern mining</li>
                  <li>Context interpretation</li>
                </ul>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Impact</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>Reduced manual review</li>
                  <li>Consistent data formatting</li>
                  <li>Faster decision cycles</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[500px] rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2070&auto=format&fit=crop" 
                alt="AI Text Processing Code" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- MICROCHECK SECTION (Dark Theme) --- */}
      <section className="py-24 bg-gray-900 text-white border-t border-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
            >
              <img 
                src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=2070&auto=format&fit=crop" 
                alt="Data Validation and Security" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="order-1 lg:order-2 space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-orange-400">
                MicroCheck: Automated Data Validation Framework
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3 text-white">Purpose</h3>
                <p className="text-lg text-gray-400 mb-2">Data errors slow teams down.</p>
                <p className="text-lg text-gray-300 font-medium">MicroCheck identifies problems before they enter systems.</p>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3 text-white">Validation Functions</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400">
                  <li>Missing/incorrect fields</li>
                  <li>Logical mismatches</li>
                  <li>Duplicate detection</li>
                  <li>Format inconsistencies</li>
                  <li>Policy rule enforcement</li>
                </ul>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3 text-white">Benefits</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400">
                  <li>Improved data reliability</li>
                  <li>Lower manual correction workload</li>
                  <li>Faster operational turnaround</li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SYNCLITE SECTION (Light Theme) --- */}
      <section className="py-24 bg-white text-gray-900 border-t border-gray-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-red-500">
                SyncLite: Lightweight Data Synchronization Layer
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Purpose</h3>
                <p className="text-lg text-gray-600">SyncLite keeps distributed datasets aligned when multiple tools are used by the same team.</p>
              </motion.div>

              <motion.div variants={fadeUp} className="pt-4">
                <h3 className="text-2xl font-semibold mb-3">Core Advantages</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>Conflict resolution logic</li>
                  <li>Time-based sync schedules</li>
                  <li>Partial sync to reduce load</li>
                  <li>Simple configuration</li>
                  <li>Integrates with microservices</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[400px] rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2068&auto=format&fit=crop" 
                alt="Data Synchronization Servers" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;