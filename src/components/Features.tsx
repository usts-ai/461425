import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaRobot, 
  FaUserFriends, 
  FaChartLine, 
  FaLock, 
  FaMobileAlt, 
  FaCloudDownloadAlt,
  FaLightbulb
} from 'react-icons/fa';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FaRobot />,
      title: "Assistant Virtuel IA",
      description: "Un chatbot intuitif qui apprend de vos interactions et s'adapte à vos préférences pour une assistance personnalisée.",
      color: "bg-blue-100 text-blue-600"
    },
    {
      icon: <FaUserFriends />,
      title: "Recommandations Personnalisées",
      description: "Notre algorithme analyse votre comportement pour vous proposer du contenu parfaitement adapté à vos besoins.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      icon: <FaChartLine />,
      title: "Suivi de Performance",
      description: "Visualisez votre progression et obtenez des rapports détaillés générés par notre intelligence artificielle.",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: <FaLock />,
      title: "Sécurité Avancée",
      description: "Protection complète de vos données personnelles avec un chiffrement de bout en bout et authentification multi-facteurs.",
      color: "bg-red-100 text-red-600"
    },
    {
      icon: <FaMobileAlt />,
      title: "Design Responsive",
      description: "Une interface utilisateur optimisée pour tous les appareils, assurant une expérience fluide sur smartphone et tablette.",
      color: "bg-amber-100 text-amber-600"
    },
    {
      icon: <FaCloudDownloadAlt />,
      title: "Synchronisation Cloud",
      description: "Accédez à vos données depuis n'importe quel appareil grâce à notre système de synchronisation automatique.",
      color: "bg-indigo-100 text-indigo-600"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <section className="py-16 bg-gray-50" id="fonctionnalités">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <FaLightbulb className="text-blue-600 text-2xl" />
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Fonctionnalités Intelligentes
          </h2>
          <p className="text-xl text-gray-600">
            Découvrez comment notre application mobile révolutionne votre expérience utilisateur grâce à des technologies d'intelligence artificielle avancées.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              <motion.div 
                className={`w-16 h-16 ${feature.color} rounded-lg flex items-center justify-center mb-6`}
                whileHover={{ rotate: 5, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl">{feature.icon}</span>
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
