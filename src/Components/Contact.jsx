import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan backend API call aayegi (e.g., EmailJS ya koi aur service)
    setIsSubmitted(true);
    
    // 5 second baad success message hatane ke liye
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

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
      <section className="relative w-full min-h-[60vh] flex items-center bg-gray-950 text-white overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop" 
            alt="Contact Us Background" 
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
              Contact Us
            </motion.h1>
            <motion.p 
              variants={fadeUp}
              className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl mx-auto"
            >
              We welcome conversations about product exploration, collaborations, technical questions, and partnership opportunities.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* --- CONTACT DETAILS & FORM SECTION (Light Theme) --- */}
      <section className="py-24 bg-white text-gray-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Contact Information */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-10"
            >
              <motion.div variants={fadeUp}>
                <h3 className="text-2xl font-bold mb-4 text-blue-700 border-b pb-2">Address:</h3>
                <p className="text-lg text-gray-600 leading-relaxed font-medium">
                  No.09, 1st Floor, Byraveshwarnagar, Nagarabhavi Road, Nagarabhavi,<br />
                  Bangalore North,<br />
                  Karnataka,<br />
                  India, 560072.
                </p>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h3 className="text-2xl font-bold mb-4 text-blue-700 border-b pb-2">Email:</h3>
                <p className="text-lg text-gray-600 font-medium hover:text-blue-600 transition-colors cursor-pointer">
                  📩 support@edvisionarytech.in
                </p>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h3 className="text-2xl font-bold mb-4 text-blue-700 border-b pb-2">Website:</h3>
                <a 
                  href="https://edvisionarytech.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-lg text-gray-600 font-medium hover:text-blue-600 transition-colors break-all"
                >
                  🌐 https://edvisionarytech.in
                </a>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-gray-50 p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100"
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Send us a message</h2>
              
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center"
                  >
                    <span className="font-medium">Thank you! Your message has been sent successfully. We will get back to you soon.</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Your Message</label>
                  <textarea 
                    id="message" 
                    rows="4" 
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-md active:scale-[0.98]"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;