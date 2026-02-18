import React from "react";
import { motion } from "framer-motion";

const Company = () => {
  // Animation Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  return (
    <div className="w-full">
      {/* --- HERO / ABOUT SECTION (Dark Theme) --- */}
      <section className="relative w-full min-h-[85vh] flex items-center bg-gray-950 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" 
            alt="Corporate Office" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div 
            className="max-w-4xl"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.p 
              variants={fadeUp} 
              className="text-blue-500 font-semibold tracking-widest uppercase text-sm mb-4"
            >
              COMPANY PAGE - A DEEP STORY-DRIVEN PROFILE
            </motion.p>
            
            <motion.h1 
              variants={fadeUp}
              className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8"
            >
              About EDVISIONARY
            </motion.h1>

            <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
              <motion.p variants={fadeUp}>
                We are a young, research-oriented technology company working at the intersection of software engineering, automation, and intelligent systems.
              </motion.p>
              
              <motion.p variants={fadeUp}>
                Our focus is long-term: craft foundational tools that become essential building blocks for modern digital operations.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- OUR ORIGIN SECTION (Light Theme) --- */}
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
              <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold tracking-tight">
                Our Origin
              </motion.h2>
              <motion.div variants={fadeUp} className="w-20 h-1 bg-blue-600 rounded-full"></motion.div>
              
              <motion.p variants={fadeUp} className="text-lg text-gray-600 leading-relaxed font-medium">
                EDVISIONARY emerged from a simple realization:
              </motion.p>
              <motion.p variants={fadeUp} className="text-2xl text-gray-900 font-semibold leading-relaxed border-l-4 border-blue-600 pl-4">
                Most organizations don’t lack data - they lack clarity and automation.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 leading-relaxed">
                We wanted to build solutions that restore clarity, remove friction, and make teams more effective.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 leading-relaxed">
                Rather than simply offering development work, we operate as a product laboratory, experimenting with ideas, analyzing patterns, and converting insights into usable solutions.
              </motion.p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
                alt="Team working together" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- CORE PRINCIPLES SECTION (Dark Theme) --- */}
      <section className="py-24 bg-gray-950 text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Core Principles We Follow</h2>
            <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {/* Principle 1 */}
            <motion.div variants={fadeUp} className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3 text-white">
                1. Integrity in Technology
              </h3>
              <p className="text-gray-400 leading-relaxed mb-2">
                We do not use exaggerated claims or opaque systems.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Every feature has a purpose and measurable outcome.
              </p>
            </motion.div>

            {/* Principle 2 */}
            <motion.div variants={fadeUp} className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3 text-white">
                2. Modular Problem-Solving
              </h3>
              <p className="text-gray-400 leading-relaxed">
                All tools we create can stand alone or integrate with each other.
              </p>
            </motion.div>

            {/* Principle 3 */}
            <motion.div variants={fadeUp} className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3 text-white">
                3. Responsible AI
              </h3>
              <p className="text-gray-400 leading-relaxed mb-2">
                AI helps structure information and automate routine tasks -
              </p>
              <p className="text-gray-400 leading-relaxed">
                but always with transparency, boundaries, and user control.
              </p>
            </motion.div>

            {/* Principle 4 */}
            <motion.div variants={fadeUp} className="bg-gray-900 p-8 rounded-2xl border border-gray-800">
              <h3 className="text-xl font-semibold mb-3 text-white">
                4. Sustainable Engineering
              </h3>
              <p className="text-gray-400 leading-relaxed">
                We use scalable architectures that support long-term growth and reduce maintenance burdens.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- VISION & MISSION SECTION (Light Theme) --- */}
      <section className="py-24 bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-12"
          >
            {/* Vision */}
            <motion.div variants={fadeUp} className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-3xl font-bold tracking-tight mb-6 text-blue-600">Our Vision</h2>
              <p className="text-xl text-gray-700 leading-relaxed font-light">
                To create dependable digital frameworks that help businesses operate with clarity, precision, and speed - without complexity.
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div variants={fadeUp} className="bg-blue-600 p-12 rounded-3xl shadow-lg text-white">
              <h2 className="text-3xl font-bold tracking-tight mb-6">Our Mission</h2>
              <p className="text-xl text-blue-50 leading-relaxed font-light">
                To develop practical, adaptive products that address real-world operational challenges through the thoughtful use of software and AI.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Company;