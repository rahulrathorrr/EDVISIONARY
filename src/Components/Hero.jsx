import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative w-full min-h-screen flex items-center bg-gray-950 text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
          alt="Technology Background" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-950"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div 
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Main Large Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-tight"
          >
            Designing the Next Generation of Practical, Intelligent Software
          </motion.h1>

          <div className="space-y-6 text-lg md:text-xl text-gray-300 font-light leading-relaxed">
            <motion.p variants={itemVariants}>
              At EDVISIONARY TECHNOLOGIES PRIVATE LIMITED, we believe meaningful technology doesn’t begin with code - it begins with understanding how people work, where they lose time, and which processes slow them down.
            </motion.p>
            
            <motion.p variants={itemVariants}>
              We are a product-driven technology startup in Bangalore, building intelligent software that blends structured engineering with responsible AI.
            </motion.p>
            
            <motion.p variants={itemVariants}>
              Our work revolves around one goal: Creating tools that simplify decisions, reduce repetitive work, and enhance operational clarity.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;