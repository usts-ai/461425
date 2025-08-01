import React from 'react';
import { motion } from 'framer-motion';
import { FaApple, FaGooglePlay, FaArrowRight, FaRobot } from 'react-icons/fa';

const CTA: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background with gradient and shapes */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-700 z-0">
        {/* Animated shapes */}
        <motion.div
          className="absolute top-10 right-10 w-40 h-40 rounded-full bg-white opacity-10"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-white opacity-10"
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -15, 0],
            y: [0, 15, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-white opacity-5"
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-white"
          >
            <motion.h2 
              variants={itemVariants}
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            >
              Prêt à révolutionner votre expérience mobile ?
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className="text-xl opacity-90 mb-10 max-w-3xl mx-auto"
            >
              Téléchargez notre application maintenant et découvrez la puissance de l'intelligence artificielle au service de votre quotidien. Disponible sur iOS et Android.
            </motion.p>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <motion.a
                href="#"
                className="bg-white text-blue-600 flex items-center justify-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaApple className="text-xl mr-2" />
                App Store
              </motion.a>
              
              <motion.a
                href="#"
                className="bg-white text-blue-600 flex items-center justify-center px-6 py-3 rounded-full font-medium hover:bg-opacity-90 transition-all w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaGooglePlay className="text-xl mr-2" />
                Google Play
              </motion.a>

              <motion.a
                href="#"
                className="bg-transparent border border-white text-white flex items-center justify-center px-6 py-3 rounded-full font-medium hover:bg-white hover:text-blue-600 transition-all w-full sm:w-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
                <FaArrowRight className="ml-2" />
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center"
            >
              {/* Phone mockup floating */}
              <motion.div
                className="w-64 h-auto relative"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
              >
                <div className="relative w-[240px] h-[480px] mx-auto">
                  <div className="absolute inset-0 bg-gray-900 rounded-[30px] border-[8px] border-gray-800 shadow-xl overflow-hidden">
                    <div className="absolute inset-x-0 top-0 h-6 bg-gray-800"></div>
                    <div className="h-full w-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
                      <div className="text-center text-white">
                        <div className="w-16 h-16 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-4">
                          <FaRobot className="text-white text-2xl" />
                        </div>
                        <h3 className="text-lg font-bold mb-2">IA Mobile</h3>
                        <p className="text-sm opacity-80">Intelligence artificielle dans votre poche</p>
                        <div className="mt-4 bg-white/30 rounded-full py-2 px-4 text-sm">
                          Télécharger
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <div className="mt-8 text-white/80 text-sm">
                <p>* Nécessite iOS 14+ ou Android 8.0+</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
