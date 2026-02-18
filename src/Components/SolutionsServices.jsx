import React from "react";
import { motion } from "framer-motion";

const SolutionsServices = () => {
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
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
            alt="Digital Solutions Network" 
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
              SOLUTIONS & SERVICES
            </motion.h1>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 1: System Modernization Support (Light Theme) --- */}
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
                1. System Modernization Support
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <p className="text-lg text-gray-600 mb-6">
                  We help teams transition from manual or outdated systems to modular digital workflows.
                </p>
                <h3 className="text-2xl font-semibold mb-3">How We Approach It</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>Step-by-step evaluation</li>
                  <li>Minimal disruption</li>
                  <li>Progressive enhancement</li>
                  <li>Transparent planning</li>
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
                src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2070&auto=format&fit=crop" 
                alt="System Modernization Workspace" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: AI-Assisted Transformation Units (Dark Theme) --- */}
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
                src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop" 
                alt="AI Transformation Network" 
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
                2. AI-Assisted Transformation Units
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <p className="text-lg text-gray-300 mb-6">
                  Not end-to-end replacement - but small, powerful AI-supported upgrades.
                </p>
                <h3 className="text-2xl font-semibold mb-3 text-white">We help teams:</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400">
                  <li>Extract useful information from documents</li>
                  <li>Build consistency in data</li>
                  <li>Accelerate verification workflows</li>
                  <li>Improve reporting processes</li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: Prototype Development & Technology Experimentation (Light Theme) --- */}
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
                3. Prototype Development & Technology Experimentation
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <p className="text-lg text-gray-600 mb-6">
                  For teams unsure about committing to full products:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-600">
                  <li>rapid prototypes</li>
                  <li>feasibility analysis</li>
                  <li>workflow modeling</li>
                  <li>technical risk identification</li>
                  <li>architecture outline</li>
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
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
                alt="Prototyping and Planning" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 4: Custom Micro-Tools (Dark Theme) --- */}
      <section className="py-24 bg-gray-900 text-white border-t border-gray-800 overflow-hidden">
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
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2070&auto=format&fit=crop" 
                alt="Micro-tools coding" 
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
                4. Custom Micro-Tools
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <p className="text-lg text-gray-300 mb-6">
                  We build minimal software units tailored to specific internal processes.
                </p>
                <h3 className="text-2xl font-semibold mb-3 text-white">Examples:</h3>
                <ul className="list-disc pl-6 space-y-2 text-lg text-gray-400 mb-6">
                  <li>structured data collectors</li>
                  <li>automated report creators</li>
                  <li>file processing pipelines</li>
                  <li>approval micro-systems</li>
                </ul>
                <p className="text-lg text-gray-300 font-medium italic">
                  These tools complement existing systems, rather than replacing them.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsServices;