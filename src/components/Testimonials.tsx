import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaChevronLeft, FaChevronRight, FaStar } from 'react-icons/fa';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sophie Martin",
      role: "Entrepreneuse",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      quote: "L'assistant virtuel m'a permis de gagner un temps précieux en organisant efficacement mes tâches quotidiennes. Une véritable révolution pour mon activité !",
      rating: 5
    },
    {
      id: 2,
      name: "Thomas Dubois",
      role: "Développeur",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      quote: "Les recommandations personnalisées de l'application sont d'une précision incroyable. Je découvre constamment de nouveaux outils adaptés à mes besoins spécifiques.",
      rating: 5
    },
    {
      id: 3,
      name: "Julie Petit",
      role: "Directrice Marketing",
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      quote: "Le suivi de performance intégré m'aide à visualiser mes progrès de manière claire et motivante. Les rapports générés par l'IA sont d'une pertinence remarquable.",
      rating: 4
    },
    {
      id: 4,
      name: "Marc Leroy",
      role: "Étudiant",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      quote: "Grâce à cette application, j'optimise mon temps d'étude et j'améliore mes résultats. L'IA comprend parfaitement mes points faibles et me propose des exercices ciblés.",
      rating: 5
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  
  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };
  
  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 500 : -500,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -500 : 500,
      opacity: 0
    })
  };

  const [slideDirection, setSlideDirection] = useState(0);

  const handleNext = () => {
    setSlideDirection(1);
    nextTestimonial();
  };

  const handlePrev = () => {
    setSlideDirection(-1);
    prevTestimonial();
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Ce que nos utilisateurs disent
          </h2>
          <p className="text-xl text-gray-600">
            Découvrez comment notre application transforme le quotidien de nos utilisateurs grâce à l'intelligence artificielle.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Decorative elements */}
          <motion.div 
            className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-blue-50 rounded-full opacity-70 z-0"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 20, repeat: Infinity }}
          />
          
          <motion.div 
            className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-56 h-56 bg-purple-50 rounded-full opacity-70 z-0"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -90, 0],
            }}
            transition={{ duration: 15, repeat: Infinity }}
          />

          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 relative z-10">
            <div className="relative">
              <AnimatePresence initial={false} custom={slideDirection}>
                <motion.div
                  key={activeIndex}
                  custom={slideDirection}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="text-center"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-8"
                  >
                    <div className="mx-auto w-20 h-20 rounded-full overflow-hidden mb-4 border-4 border-blue-100">
                      <img 
                        src={testimonials[activeIndex].avatar} 
                        alt={testimonials[activeIndex].name}
                        className="w-full h-full object-cover" 
                        onError={(e) => {
                          e.currentTarget.src = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100";
                        }}
                      />
                    </div>
                    <div className="flex justify-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i}
                          className={i < testimonials[activeIndex].rating ? "text-yellow-400" : "text-gray-300"} 
                          size={20}
                        />
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="relative mb-8"
                  >
                    <FaQuoteLeft className="text-blue-200 text-4xl absolute -top-4 -left-2" />
                    <p className="text-xl md:text-2xl text-gray-700 italic px-4 md:px-12">
                      {testimonials[activeIndex].quote}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <h3 className="font-bold text-xl text-gray-800">{testimonials[activeIndex].name}</h3>
                    <p className="text-blue-600">{testimonials[activeIndex].role}</p>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              <div className="flex justify-center mt-8 space-x-4">
                <motion.button
                  className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  onClick={handlePrev}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaChevronLeft />
                </motion.button>
                
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      className={`w-3 h-3 rounded-full ${
                        index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'
                      } transition-colors`}
                      onClick={() => {
                        setSlideDirection(index > activeIndex ? 1 : -1);
                        setActiveIndex(index);
                      }}
                    />
                  ))}
                </div>
                
                <motion.button
                  className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  onClick={handleNext}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaChevronRight />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
