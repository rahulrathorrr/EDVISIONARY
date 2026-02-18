import React from "react";
import { motion } from "framer-motion";
import { Layers } from "lucide-react";

const HomeSections = () => {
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
      {/* --- WHY WE EXIST SECTION (Light Theme) --- */}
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
                Why We Exist
              </motion.h2>
              <motion.div variants={fadeUp} className="w-20 h-1 bg-blue-600 rounded-full"></motion.div>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 leading-relaxed">
                Across industries, teams struggle with fragmented systems, manual data processing, and slow internal workflows.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 leading-relaxed">
                Traditional software solutions are often oversized, expensive, or too rigid.
              </motion.p>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 leading-relaxed font-medium">
                We create alternatives - modular tools, automation components, and AI-assisted systems that integrate into existing environments without forcing teams to change their identity or workflow.
              </motion.p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" 
                alt="Technology Workspace" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/10 mix-blend-multiply"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- WHAT MAKES US DIFFERENT SECTION (Dark Theme) --- */}
      <section className="py-24 bg-gray-950 text-white border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">What Makes Us Different</h2>
            <div className="w-20 h-1 bg-blue-500 rounded-full mx-auto"></div>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-10"
          >
            {[
              {
                title: "We build software like scientific exploration",
                desc: "Every product starts as a hypothesis, becomes a prototype, then evolves through real-world testing."
              },
              {
                title: "We design for usefulness, not complexity",
                desc: "A good tool should feel light, direct, and reliable - not overwhelming."
              },
              {
                title: "We use AI with discipline",
                desc: "AI is integrated only where it improves clarity, structure, or speed - never as a substitute for human judgment."
              },
              {
                title: "We create technology that grows with teams",
                desc: "Our software is modular, cloud-ready, and scalable, ensuring it strengthens as businesses grow."
              }
            ].map((item, index) => (
              <motion.div 
                key={index} 
                variants={fadeUp}
                className="bg-gray-900 p-8 rounded-2xl border border-gray-800 hover:border-gray-700 transition-colors"
              >
                <h3 className="text-xl font-semibold mb-3 flex items-start text-blue-400">
                  <span className="mr-3 mt-1">✔</span> 
                  <span className="text-white">{item.title}</span>
                </h3>
                <p className="text-gray-400 leading-relaxed pl-8">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- OUR PRODUCT FAMILY SECTION (Light Theme) --- */}
      <section className="py-24 bg-gray-50 text-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Our Product Family</h2>
            <div className="w-20 h-1 bg-blue-600 rounded-full mx-auto mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We are currently developing a suite of foundational products:
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-4 max-w-4xl mx-auto"
          >
            {[
              "EdFlow - Workflow Orchestration & Automation Engine",
              "InsightGrid - Unified Business Intelligence Dashboard",
              "TextSense Engine - AI-Driven Text Structuring & Extraction",
              "MicroCheck - Automated Data Validation & Compliance Logic",
              "SyncLite - Lightweight Data Synchronization Layer"
            ].map((product, index) => (
              <motion.div 
                key={index}
                variants={fadeUp}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4 hover:shadow-md transition-shadow"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </div>
                <p className="text-lg font-medium text-gray-800">{product}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-16 text-center"
          >
            <p className="text-lg text-gray-600 max-w-3xl mx-auto font-medium bg-blue-50 p-6 rounded-2xl">
              Each of these products addresses a specific operational problem that many teams face but rarely solve effectively.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomeSections;