'use client';

import { motion } from 'framer-motion';
import { FiBriefcase, FiBook, FiAward } from 'react-icons/fi';

const experiences = [
  {
    id: 1,
    role: 'Développeuse Full Stack',
    company: 'Entreprise Tech',
    period: '2023 - Présent',
    description: 'Développement et maintenance d\'applications web et mobiles avec React, Node.js et MongoDB. Implémentation de nouvelles fonctionnalités et optimisation des performances.',
    icon: <FiBriefcase className="w-6 h-6 text-primary" />,
    type: 'work'
  },
  {
    id: 2,
    role: 'Développeuse Frontend',
    company: 'Agence Web',
    period: '2021 - 2023',
    description: 'Création d\'interfaces utilisateur réactives et accessibles avec React et Next.js. Collaboration avec les designers pour transformer des maquettes en composants fonctionnels.',
    icon: <FiBriefcase className="w-6 h-6 text-primary" />,
    type: 'work'
  },
  {
    id: 3,
    role: 'MIAGE - Master en Informatique',
    company: 'École Marocaine des Sciences de l\'Ingénieur (EMSI)',
    period: '2019 - 2024',
    description: 'Formation en Méthodes Informatiques Appliquées à la Gestion des Entreprises. Spécialisation en développement web, bases de données et systèmes d\'information.',
    icon: <FiBook className="w-6 h-6 text-primary" />,
    type: 'education'
  },
  {
    id: 4,
    role: 'Développeuse Stagiaire',
    company: 'Startup Tech',
    period: 'Été 2022',
    description: 'Stage de développement d\'une application mobile avec React Native. Implémentation de fonctionnalités clés et tests utilisateurs.',
    icon: <FiBriefcase className="w-6 h-6 text-primary" />,
    type: 'internship'
  },
  {
    id: 5,
    role: 'Licence en Informatique',
    company: 'Université Hassan II',
    period: '2016 - 2019',
    description: 'Formation fondamentale en informatique couvrant les algorithmes, les structures de données, les bases de données et les réseaux informatiques.',
    icon: <FiBook className="w-6 h-6 text-primary" />,
    type: 'education'
  },
  {
    id: 6,
    role: 'Certification AWS Cloud Practitioner',
    company: 'Amazon Web Services',
    period: '2023',
    description: 'Certification validant les compétences fondamentales en cloud computing et les services AWS de base.',
    icon: <FiAward className="w-6 h-6 text-primary" />,
    type: 'certification'
  }
];

const ExperienceItem = ({ experience, index }: { experience: any, index: number }) => {
  return (
    <motion.div 
      className={`relative pl-8 pb-8 border-l-2 border-primary/20 ${index !== experiences.length - 1 ? '' : 'pb-0'}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
        <div className="w-3 h-3 bg-white rounded-full"></div>
      </div>
      
      <div className="flex items-center mb-2">
        <div className="p-1.5 mr-3 rounded-md bg-primary/10">
          {experience.icon}
        </div>
        <div>
          <h3 className="text-lg font-bold">{experience.role}</h3>
          <div className="flex flex-wrap items-center text-sm text-text/70">
            <span>{experience.company}</span>
            <span className="mx-2">•</span>
            <span className="text-primary">{experience.period}</span>
          </div>
        </div>
      </div>
      
      <p className="mt-2 text-text/80 pl-9">
        {experience.description}
      </p>
    </motion.div>
  );
};

export default function Experience() {
  const workExperiences = experiences.filter(exp => exp.type === 'work');
  const education = experiences.filter(exp => exp.type === 'education');
  const certifications = experiences.filter(exp => exp.type === 'certification');
  const internships = experiences.filter(exp => exp.type === 'internship');

  return (
    <section id="experience" className="section bg-section">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium text-primary">MON PARCOURS</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Expérience & Formation</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <FiBriefcase className="mr-3 text-primary" />
              Expérience Professionnelle
            </h3>
            <div className="relative">
              {workExperiences.map((exp, index) => (
                <ExperienceItem key={exp.id} experience={exp} index={index} />
              ))}
            </div>

            <h3 className="text-2xl font-bold mt-16 mb-8 flex items-center">
              <FiBriefcase className="mr-3 text-primary" />
              Stages
            </h3>
            <div className="relative">
              {internships.map((exp, index) => (
                <ExperienceItem key={exp.id} experience={exp} index={index} />
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center">
              <FiBook className="mr-3 text-primary" />
              Formation
            </h3>
            <div className="relative">
              {education.map((edu, index) => (
                <ExperienceItem key={edu.id} experience={edu} index={index} />
              ))}
            </div>

            <h3 className="text-2xl font-bold mt-16 mb-8 flex items-center">
              <FiAward className="mr-3 text-primary" />
              Certifications
            </h3>
            <div className="relative">
              {certifications.map((cert, index) => (
                <ExperienceItem key={cert.id} experience={cert} index={index} />
              ))}
            </div>
          </div>
        </div>

        <motion.div 
          className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-4">Envie d'en savoir plus ?</h3>
          <p className="max-w-2xl mx-auto mb-6">
            Mon CV complet est disponible en téléchargement. N'hésitez pas à le consulter pour plus de détails sur mon parcours et mes compétences.
          </p>
          <a 
            href="/cv-ouiam-elkansouli.pdf" 
            download
            className="btn btn-outline inline-flex items-center"
          >
            Télécharger mon CV
            <svg 
              className="w-5 h-5 ml-2" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth="2" 
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              ></path>
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
