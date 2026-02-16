'use client';

import { skills, certifications, languages } from '../data/portfolio-data';
import { motion } from 'framer-motion';
import { CodeBracketIcon, TrophyIcon, LanguageIcon, ChartBarIcon } from '@heroicons/react/24/outline';

export default function SkillsPage() {
  // Niveaux de compétence pour la barre de progression
  const skillLevels = {
    'Débutant': 'w-1/4',
    'Intermédiaire': 'w-1/2',
    'Avancé': 'w-3/4',
    'Expert': 'w-full'
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 bg-gradient-to-b from-purple-50 to-white dark:from-gray-900 dark:to-gray-900">
        <div className="container mx-auto max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Mes Compétences
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Un aperçu de mes compétences techniques et professionnelles
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          {/* Technical Skills */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center px-6 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                <CodeBracketIcon className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-2" />
                <h2 className="text-xl font-bold text-purple-700 dark:text-purple-300">Compétences Techniques</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Langages de programmation */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Langages de Programmation
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">JavaScript/TypeScript</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Avancé</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2.5 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Python</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Intermédiaire</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2.5 rounded-full w-1/2"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Java</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Intermédiaire</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2.5 rounded-full w-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Frameworks et Bibliothèques */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Frameworks & Bibliothèques
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">React/Next.js</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Avancé</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2.5 rounded-full w-3/4"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Node.js/Express</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Intermédiaire</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2.5 rounded-full w-1/2"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Spring Boot</span>
                      <span className="text-sm text-gray-500 dark:text-gray-400">Débutant</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                      <div className="bg-purple-600 h-2.5 rounded-full w-1/4"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Outils DevOps */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  DevOps & Outils
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.devops.concat(skills.tools).map((tool, index) => (
                    <span 
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bases de données */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Bases de Données
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {skills.databases.map((db, index) => (
                    <div 
                      key={index}
                      className="flex items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                    >
                      <div className="p-2 rounded-md bg-purple-100 dark:bg-purple-900/30 mr-3">
                        <CodeBracketIcon className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <span className="text-gray-700 dark:text-gray-200">{db}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center px-6 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <ChartBarIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                <h2 className="text-xl font-bold text-blue-700 dark:text-blue-300">Compétences Transversales</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: 'Résolution de problèmes', level: 'Avancé', color: 'bg-blue-500' },
                { name: 'Travail d\'équipe', level: 'Avancé', color: 'bg-blue-500' },
                { name: 'Gestion du temps', level: 'Intermédiaire', color: 'bg-blue-400' },
                { name: 'Communication', level: 'Intermédiaire', color: 'bg-blue-400' },
                { name: 'Leadership', level: 'Intermédiaire', color: 'bg-blue-400' },
                { name: 'Créativité', level: 'Intermédiaire', color: 'bg-blue-400' },
                { name: 'Adaptabilité', level: 'Avancé', color: 'bg-blue-500' },
                { name: 'Gestion de projet', level: 'Intermédiaire', color: 'bg-blue-400' }
              ].map((skill, index) => (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${skill.color}20` }}>
                    <ChartBarIcon className={`h-8 w-8 ${skill.color.replace('bg-', 'text-')}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{skill.name}</h3>
                  <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Languages */}
          <motion.div 
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center px-6 py-2 bg-green-100 dark:bg-green-900/30 rounded-full">
                <LanguageIcon className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
                <h2 className="text-xl font-bold text-green-700 dark:text-green-300">Langues</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {languages.map((lang, index) => (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{lang.name}</h3>
                    <span className="text-sm font-medium text-green-600 dark:text-green-400">{lang.level}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{
                        width: lang.level.includes('Langue maternelle') ? '100%' : 
                               lang.level.includes('Courant') ? '80%' : 
                               lang.level.includes('Intermédiaire') ? '60%' : '40%'
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-center justify-center mb-8">
              <div className="flex items-center px-6 py-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-full">
                <TrophyIcon className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mr-2" />
                <h2 className="text-xl font-bold text-yellow-700 dark:text-yellow-300">Certifications</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="p-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 h-12 w-12 rounded-lg bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center mr-4">
                        <TrophyIcon className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{cert.name}</h3>
                        <p className="text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                        <div className="mt-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300">
                            {cert.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Vous cherchez quelqu'un avec ces compétences ?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Je suis toujours ouvert aux opportunités de collaboration. N'hésitez pas à me contacter pour discuter de votre projet.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-colors duration-200"
            >
              Me contacter
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
