import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaLightbulb, FaRobot, FaChartLine } from 'react-icons/fa';

const Hero: React.FC = () => {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  const phoneAnimation = {
    hidden: { opacity: 0, y: 50 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: 100,
        delay: 0.5,
      } 
    },
  };

  const floatingIcons = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        repeatType: "reverse",
      },
    },
  };

  return (
    <section className="min-h-screen pt-24 pb-16 flex items-center relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 z-0"></div>
      
      {/* Animated circles */}
      <motion.div 
        className="absolute top-20 right-10 w-64 h-64 rounded-full bg-blue-200 opacity-20 z-0"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
      
      <motion.div 
        className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-purple-200 opacity-20 z-0"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left content */}
          <motion.div 
            className="lg:w-1/2"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6"
              variants={item}
            >
              L'IA Révolutionne <br />
              <span className="text-blue-600">Votre Expérience Mobile</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl text-gray-600 mb-8 max-w-lg"
              variants={item}
            >
              Découvrez notre application mobile innovante avec des recommandations personnalisées et un assistant virtuel intelligent qui s'adapte à vos besoins.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 mb-12"
              variants={item}
            >
              <motion.button
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Télécharger l'app
                <FaArrowRight className="ml-2" />
              </motion.button>
              
              <motion.button
                className="bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 font-medium py-3 px-6 rounded-full flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="flex flex-wrap items-center gap-8"
              variants={item}
            >
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                    >
                      <img
                        src={`https://images.unsplash.com/photo-${1580000000000 + i * 10000}?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100`}
                        alt={`User ${i}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100`;
                        }}
                      />
                    </div>
                  ))}
                </div>
                <span className="ml-4 text-gray-600">
                  <span className="font-semibold">+2500</span> utilisateurs actifs
                </span>
              </div>
              
              <div className="flex items-center">
                <div className="text-yellow-400 mr-1">★★★★★</div>
                <span className="text-gray-600">
                  <span className="font-semibold">4.9/5</span> (230+ avis)
                </span>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right content - Phone mockup */}
          <motion.div
            className="lg:w-1/2 relative"
            variants={phoneAnimation}
            initial="hidden"
            animate="show"
          >
            <div className="relative mx-auto w-[280px] h-[580px] bg-gray-900 rounded-[40px] overflow-hidden border-[8px] border-gray-900 shadow-2xl">
              {/* Phone screen */}
              <div className="absolute inset-0 overflow-hidden bg-white">
                {/* Phone notch */}
                <div className="absolute top-0 inset-x-0 h-6 w-32 mx-auto bg-gray-900 rounded-b-xl z-20"></div>
                
                {/* Screen content */}
                <div className="absolute inset-0 pt-6 overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
                  {/* App UI mockup */}
                  <div className="h-full w-full flex flex-col">
                    {/* App header */}
                    <div className="px-4 pt-4 pb-2 flex justify-between items-center">
                      <span className="text-white font-semibold text-sm">9:41</span>
                      <div className="flex space-x-1 text-white text-xs">
                        <span>5G</span>
                        <span>100%</span>
                      </div>
                    </div>
                    
                    {/* App content */}
                    <div className="flex-1 bg-white rounded-t-3xl p-4 flex flex-col">
                      <div className="mb-4 flex items-center justify-between">
                        <div>
                          <h2 className="font-bold text-gray-800">Bonjour, Thomas</h2>
                          <p className="text-sm text-gray-500">Voici vos recommandations</p>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <FaUser className="text-blue-500" />
                        </div>
                      </div>
                      
                      {/* Features */}
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        {[
                          { title: "IA Assistant", icon: <FaRobot />, color: "bg-blue-100 text-blue-500" },
                          { title: "Analyses", icon: <FaChartLine />, color: "bg-purple-100 text-purple-500" },
                          { title: "Suggestions", icon: <FaLightbulb />, color: "bg-amber-100 text-amber-500" },
                          { title: "Préférences", icon: <FaCog />, color: "bg-green-100 text-green-500" }
                        ].map((feature, index) => (
                          <motion.div
                            key={index}
                            className="bg-gray-50 p-3 rounded-xl flex flex-col items-center"
                            whileHover={{ y: -2 }}
                          >
                            <motion.div 
                              className={`h-8 w-8 rounded-full ${feature.color} flex items-center justify-center mb-1`}
                              variants={floatingIcons}
                              animate="animate"
                            >
                              {feature.icon}
                            </motion.div>
                            <span className="text-xs font-medium">{feature.title}</span>
                          </motion.div>
                        ))}
                      </div>
                      
                      {/* Main content */}
                      <div className="flex-1 rounded-xl bg-gray-100 p-3">
                        <div className="bg-white rounded-lg p-3 mb-2 shadow-sm">
                          <div className="w-full h-2 bg-blue-200 rounded mb-2"></div>
                          <div className="w-3/4 h-2 bg-blue-100 rounded"></div>
                        </div>
                        <div className="bg-white rounded-lg p-3 mb-2 shadow-sm">
                          <div className="w-full h-2 bg-purple-200 rounded mb-2"></div>
                          <div className="w-2/3 h-2 bg-purple-100 rounded"></div>
                        </div>
                        <div className="bg-white rounded-lg p-3 shadow-sm">
                          <div className="w-full h-2 bg-amber-200 rounded mb-2"></div>
                          <div className="w-4/5 h-2 bg-amber-100 rounded"></div>
                        </div>
                      </div>
                      
                      {/* Navigation bar */}
                      <div className="pt-2 pb-1 flex justify-around items-center border-t border-gray-100 mt-2">
                        {[FaRobot, FaChartLine, FaLightbulb, FaUser].map((Icon, index) => (
                          <motion.div
                            key={index}
                            className={`p-2 ${index === 0 ? 'text-blue-500' : 'text-gray-400'}`}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Icon />
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating elements around phone */}
            <motion.div 
              className="absolute top-20 -left-5 h-16 w-16 bg-blue-100 rounded-xl flex items-center justify-center shadow-lg"
              animate={{
                y: [0, -15, 0],
                rotate: [0, 5, 0],
                transition: { duration: 5, repeat: Infinity, repeatType: "reverse" }
              }}
            >
              <FaRobot className="text-2xl text-blue-500" />
            </motion.div>
            
            <motion.div 
              className="absolute top-32 -right-4 h-14 w-14 bg-purple-100 rounded-xl flex items-center justify-center shadow-lg"
              animate={{
                y: [0, 15, 0],
                rotate: [0, -5, 0],
                transition: { duration: 4, repeat: Infinity, repeatType: "reverse" }
              }}
            >
              <FaLightbulb className="text-2xl text-purple-500" />
            </motion.div>
            
            <motion.div 
              className="absolute bottom-20 -left-6 h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center shadow-lg"
              animate={{
                y: [0, 10, 0],
                rotate: [0, -3, 0],
                transition: { duration: 6, repeat: Infinity, repeatType: "reverse" }
              }}
            >
              <FaChartLine className="text-xl text-amber-500" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
