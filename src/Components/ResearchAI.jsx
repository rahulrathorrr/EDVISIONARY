import React from "react";
import { motion } from "framer-motion";

const ResearchAI = () => {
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
            src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop" 
            alt="AI Research Abstract" 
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
              className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight uppercase"
            >
              RESEARCH & AI APPROACH
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 1: Our View on AI (Light Theme) --- */}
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
                Our View on AI
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <p className="text-lg text-gray-600 mb-6 font-medium">
                  AI is not a finished solution - it is a tool to enhance decision-making.
                </p>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">We emphasize:</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>safety</li>
                  <li>interpretability</li>
                  <li>predictable behavior</li>
                  <li>controlled use</li>
                  <li>ethical boundaries</li>
                </ul>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[450px] rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=2064&auto=format&fit=crop" 
                alt="Human and AI interaction conceptual" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: Research Areas (Dark Theme) --- */}
      <section className="py-24 bg-gray-950 text-white border-t border-gray-800 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-gray-800"
            >
              <img 
                src="https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=2070&auto=format&fit=crop" 
                alt="Data patterns and research" 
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
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-blue-400">
                Research Areas
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400">
                  <li>text intelligence</li>
                  <li>workflow prediction</li>
                  <li>anomaly identification</li>
                  <li>low-resource automation</li>
                  <li>micro-model deployments</li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: Internal AI Guidelines (Light Theme) --- */}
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
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-blue-700">
                Internal AI Guidelines
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600 mb-6">
                  <li>Every AI action must be reversible</li>
                  <li>No opaque or unexplained decisions</li>
                  <li>Human approval remains central</li>
                  <li>Data processing follows strict internal protocols</li>
                </ul>
                <p className="text-lg text-gray-800 font-medium italic border-l-4 border-blue-500 pl-4">
                  AI is used only where it genuinely reduces workload
                </p>
              </motion.div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-[450px] rounded-2xl overflow-hidden shadow-xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" 
                alt="Guidelines and protocols" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResearchAI;