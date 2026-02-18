import React from "react";
import { motion } from "framer-motion";

const Careers = () => {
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
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" 
            alt="Team Collaboration" 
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
              Build With Us
            </motion.h1>

            <motion.p 
              variants={fadeUp}
              className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto"
            >
              Working at EDVISIONARY means contributing to early-stage products that can shape future workflows.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 1: What We Offer (Light Theme) --- */}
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
                What We Offer
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-600">
                  <li>Opportunity to build foundational technology</li>
                  <li>Space to experiment and explore ideas</li>
                  <li>Exposure to product lifecycle from zero</li>
                  <li>Learning-oriented culture</li>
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
                src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" 
                alt="Learning and Building together" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: Who Thrives Here (Dark Theme) --- */}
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
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2084&auto=format&fit=crop" 
                alt="Focused developer working" 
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
                Who Thrives Here
              </motion.h2>
              
              <motion.div variants={fadeUp} className="pt-4">
                <p className="text-xl text-gray-300 mb-6 font-medium">
                  People who:
                </p>
                <ul className="list-disc pl-6 space-y-4 text-lg text-gray-400">
                  <li>enjoy solving real-world problems</li>
                  <li>value clarity over buzzwords</li>
                  <li>prefer building rather than talking</li>
                  <li>respect simplicity in engineering</li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;