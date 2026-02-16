'use client';

import { experience, education } from '../data/portfolio-data';
import { motion } from 'framer-motion';
import { BriefcaseIcon, AcademicCapIcon, CalendarIcon, MapPinIcon } from '@heroicons/react/24/outline';

export default function ExperiencePage() {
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
              Mon Parcours
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Découvrez mon expérience professionnelle et ma formation académique
            </p>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 w-1 h-full bg-gray-200 dark:bg-gray-700 -translate-x-1/2"></div>
            
            {/* Experience */}
            <div className="mb-16">
              <motion.div 
                className="flex items-center justify-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center px-6 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                  <BriefcaseIcon className="h-5 w-5 text-purple-600 dark:text-purple-400 mr-2" />
                  <h2 className="text-xl font-bold text-purple-700 dark:text-purple-300">Expérience Professionnelle</h2>
                </div>
              </motion.div>

              <div className="space-y-8">
                {experience.map((exp, index) => (
                  <motion.div 
                    key={index}
                    className={`relative flex ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-1/2 w-4 h-4 bg-purple-600 rounded-full -translate-x-1/2 z-10"></div>
                    
                    {/* Content */}
                    <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                        <p className="text-purple-600 dark:text-purple-400 font-medium">{exp.company}</p>
                        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          <span>{exp.period}</span>
                        </div>
                        <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 mr-2 flex-shrink-0"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    {/* Empty div for spacing */}
                    <div className="w-2/12"></div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <motion.div 
                className="flex items-center justify-center my-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="flex items-center px-6 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <AcademicCapIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2" />
                  <h2 className="text-xl font-bold text-blue-700 dark:text-blue-300">Formation Académique</h2>
                </div>
              </motion.div>

              <div className="space-y-8">
                {education.map((edu, index) => {
                  const isEven = index % 2 === 0;
                  return (
                    <motion.div 
                      key={index}
                      className={`relative flex ${isEven ? 'flex-row' : 'flex-row-reverse'} items-center`}
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                    >
                      {/* Timeline dot */}
                      <div className="absolute left-1/2 w-4 h-4 bg-blue-600 rounded-full -translate-x-1/2 z-10"></div>
                      
                      {/* Content */}
                      <div className={`w-5/12 ${isEven ? 'pr-8 text-right' : 'pl-8'}`}>
                        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                          <p className="text-blue-600 dark:text-blue-400 font-medium">{edu.institution}</p>
                          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                            <CalendarIcon className="h-4 w-4 mr-1" />
                            <span>{edu.period}</span>
                          </div>
                          <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                            {edu.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Empty div for spacing */}
                      <div className="w-2/12"></div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
          
          {/* CTA Section */}
          <motion.div 
            className="mt-20 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Vous souhaitez en savoir plus sur mon parcours ?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              N'hésitez pas à télécharger mon CV complet ou à me contacter pour plus d'informations.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-200"
              >
                Télécharger mon CV
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-purple-600 text-base font-medium rounded-md text-purple-600 dark:text-purple-400 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                Me contacter
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
