import React from 'react';
import { motion } from 'framer-motion';
import { FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaRobot } from 'react-icons/fa';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <FaTwitter />, url: '#', name: 'Twitter' },
    { icon: <FaFacebook />, url: '#', name: 'Facebook' },
    { icon: <FaInstagram />, url: '#', name: 'Instagram' },
    { icon: <FaLinkedin />, url: '#', name: 'LinkedIn' }
  ];

  const footerLinks = [
    { title: 'Produit', links: ['Fonctionnalités', 'Tarifs', 'Témoignages', 'FAQ'] },
    { title: 'Entreprise', links: ['À propos', 'Équipe', 'Carrières', 'Contact'] },
    { title: 'Ressources', links: ['Blog', 'Tutoriels', 'Documentation', 'Support'] },
    { title: 'Légal', links: ['Conditions', 'Confidentialité', 'Cookies', 'Licences'] }
  ];

  return (
    <footer className="bg-gray-100 pt-12 pb-6 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Logo et description */}
          <div className="lg:col-span-2">
            <motion.div 
              className="flex items-center mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <FaRobot className="text-blue-600 text-3xl mr-2" />
              <span className="font-bold text-xl text-gray-800">IA Mobile</span>
            </motion.div>
            <p className="text-gray-600 mb-6">
              Notre application mobile intégrant l'intelligence artificielle vous offre une expérience utilisateur fluide et des fonctionnalités avancées pour répondre à tous vos besoins.
            </p>
            <div className="flex space-x-4 mb-8">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  aria-label={social.name}
                  className="text-gray-600 hover:text-blue-600 text-lg"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Liens */}
          {footerLinks.map((column, columnIndex) => (
            <div key={columnIndex} className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <motion.li key={linkIndex} whileHover={{ x: 5 }}>
                    <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div 
          className="border-t border-gray-200 pt-6 mt-6 text-center text-gray-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p>© {new Date().getFullYear()} IA Mobile. Tous droits réservés.</p>
          <p className="mt-1">Conçu avec passion pour une expérience utilisateur exceptionnelle</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
