import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaUsers, FaMobile, FaDownload, FaStar } from 'react-icons/fa';
import { PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Stats: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0.4, 0.6], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0.4, 0.6], [0, 1]);

  const [activeTab, setActiveTab] = useState("utilisation");

  const stats = [
    {
      icon: <FaUsers className="text-blue-500" />,
      value: "+25K",
      label: "Utilisateurs actifs",
      color: "from-blue-400 to-blue-600"
    },
    {
      icon: <FaMobile className="text-purple-500" />,
      value: "98%",
      label: "Satisfaction client",
      color: "from-purple-400 to-purple-600"
    },
    {
      icon: <FaDownload className="text-green-500" />,
      value: "+100K",
      label: "Téléchargements",
      color: "from-green-400 to-green-600"
    },
    {
      icon: <FaStar className="text-amber-500" />,
      value: "4.9/5",
      label: "Note moyenne",
      color: "from-amber-400 to-amber-600"
    }
  ];

  // Données pour les graphiques
  const pieData = [
    { name: 'Utilisateurs iOS', value: 65, color: '#3182CE' },
    { name: 'Utilisateurs Android', value: 35, color: '#68D391' }
  ];

  const usageData = [
    { name: 'Jan', value: 4000 },
    { name: 'Fév', value: 5200 },
    { name: 'Mar', value: 4800 },
    { name: 'Avr', value: 7000 },
    { name: 'Mai', value: 6500 },
    { name: 'Juin', value: 8200 },
    { name: 'Juil', value: 9000 }
  ];

  const featureData = [
    { name: 'Assistant IA', utilisations: 8500 },
    { name: 'Recommandations', utilisations: 6800 },
    { name: 'Suivi perf.', utilisations: 5400 },
    { name: 'Analyses', utilisations: 4200 },
    { name: 'Chat', utilisations: 3800 }
  ];

  const tabItems = [
    { id: "utilisation", label: "Utilisation" },
    { id: "fonctionnalités", label: "Fonctionnalités" },
    { id: "plateforme", label: "Plateforme" }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Des résultats impressionnants
          </h2>
          <p className="text-xl text-gray-600">
            Notre application IA mobile génère des performances exceptionnelles et transforme l'expérience de nos utilisateurs.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="relative z-10">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-xl">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
              <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color}`}></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          style={{ scale, opacity }}
          className="bg-white rounded-xl shadow-xl p-6 md:p-8"
        >
          <div className="flex flex-wrap justify-center mb-8 gap-2">
            {tabItems.map((tab) => (
              <motion.button
                key={tab.id}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>

          <div className="h-[400px]">
            <AnimatedTabContent activeTab={activeTab} />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AnimatedTabContent: React.FC<{ activeTab: string }> = ({ activeTab }) => {
  // Données pour les graphiques
  const pieData = [
    { name: 'Utilisateurs iOS', value: 65, color: '#3182CE' },
    { name: 'Utilisateurs Android', value: 35, color: '#68D391' }
  ];

  const usageData = [
    { name: 'Jan', value: 4000 },
    { name: 'Fév', value: 5200 },
    { name: 'Mar', value: 4800 },
    { name: 'Avr', value: 7000 },
    { name: 'Mai', value: 6500 },
    { name: 'Juin', value: 8200 },
    { name: 'Juil', value: 9000 }
  ];

  const featureData = [
    { name: 'Assistant IA', utilisations: 8500 },
    { name: 'Recommandations', utilisations: 6800 },
    { name: 'Suivi perf.', utilisations: 5400 },
    { name: 'Analyses', utilisations: 4200 },
    { name: 'Chat', utilisations: 3800 }
  ];

  return (
    <motion.div
      key={activeTab}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      {activeTab === "utilisation" && (
        <div className="h-full">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Évolution de l'utilisation</h3>
          <p className="text-gray-600 mb-6">Nombre d'utilisateurs actifs quotidiens au cours des 7 derniers mois.</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={usageData}
                margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
              >
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3182CE" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3182CE" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF2F7" />
                <XAxis dataKey="name" tick={{ fill: '#718096' }} />
                <YAxis tick={{ fill: '#718096' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0px 4px 20px rgba(0,0,0,0.1)', border: 'none' }}
                  formatter={(value: any) => [`${value} utilisateurs`]}
                  labelStyle={{ color: '#2D3748' }}
                />
                <Area type="monotone" dataKey="value" stroke="#3182CE" fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === "fonctionnalités" && (
        <div className="h-full">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Utilisation des fonctionnalités</h3>
          <p className="text-gray-600 mb-6">Nombre d'utilisations par fonctionnalité au cours du dernier mois.</p>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={featureData}
                margin={{ top: 10, right: 30, left: 20, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#EDF2F7" />
                <XAxis dataKey="name" tick={{ fill: '#718096' }} />
                <YAxis tick={{ fill: '#718096' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0px 4px 20px rgba(0,0,0,0.1)', border: 'none' }}
                  formatter={(value: any) => [`${value} utilisations`]}
                  labelStyle={{ color: '#2D3748' }}
                />
                <Bar dataKey="utilisations" fill="#805AD5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === "plateforme" && (
        <div className="h-full flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="w-full md:w-1/2 flex flex-col items-center">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Distribution par plateforme</h3>
            <p className="text-gray-600 mb-6 text-center">Répartition des utilisateurs par système d'exploitation.</p>
            <div className="w-[250px] h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={80}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    animationDuration={1000}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => [`${value}%`]}
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0px 4px 20px rgba(0,0,0,0.1)', border: 'none' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col">
            <div className="space-y-6 mt-4 md:mt-0">
              {pieData.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-4 h-4 rounded-full mr-3" style={{ backgroundColor: item.color }}></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-medium text-gray-700">{item.name}</span>
                      <span className="font-semibold text-gray-800">{item.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full" 
                        style={{ backgroundColor: item.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                      ></motion.div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Analyse</h4>
              <p className="text-gray-600 text-sm">
                Les utilisateurs iOS représentent actuellement la majorité de notre base d'utilisateurs. 
                Nous travaillons activement à améliorer l'expérience sur Android pour équilibrer cette répartition.
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default Stats;
