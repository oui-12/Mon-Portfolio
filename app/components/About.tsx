'use client';

import { motion } from 'framer-motion';
import { FiAward, FiCode, FiCpu, FiServer, FiSmartphone, FiDatabase, FiGitBranch, FiArrowRight } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaDocker, FaGithub } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiPostgresql, SiGraphql } from 'react-icons/si';

const skills = [
  { name: 'Frontend', icon: <FiCode className="w-6 h-6" />, items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Redux'] },
  { name: 'Backend', icon: <FiServer className="w-6 h-6" />, items: ['Node.js', 'Express', 'NestJS', 'REST APIs', 'GraphQL'] },
  { name: 'Mobile', icon: <FiSmartphone className="w-6 h-6" />, items: ['React Native', 'Expo', 'Responsive Design'] },
  { name: 'Base de données', icon: <FiDatabase className="w-6 h-6" />, items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Redis'] },
  { name: 'DevOps', icon: <FiGitBranch className="w-6 h-6" />, items: ['Docker', 'CI/CD', 'AWS', 'Nginx', 'PM2'] },
  { name: 'Outils', icon: <FiCpu className="w-6 h-6" />, items: ['Git', 'GitHub', 'Jest', 'Postman', 'Figma'] },
];

const techIcons = [
  { icon: <FaReact className="w-8 h-8 text-[#61DAFB]" />, name: 'React' },
  { icon: <SiNextdotjs className="w-8 h-8 text-black dark:text-white" />, name: 'Next.js' },
  { icon: <SiTypescript className="w-8 h-8 text-[#3178C6]" />, name: 'TypeScript' },
  { icon: <FaNodeJs className="w-8 h-8 text-[#68A063]" />, name: 'Node.js' },
  { icon: <SiTailwindcss className="w-8 h-8 text-[#38BDF8]" />, name: 'Tailwind CSS' },
  { icon: <SiMongodb className="w-8 h-8 text-[#47A248]" />, name: 'MongoDB' },
  { icon: <SiPostgresql className="w-8 h-8 text-[#336791]" />, name: 'PostgreSQL' },
  { icon: <SiGraphql className="w-8 h-8 text-[#E10098]" />, name: 'GraphQL' },
  { icon: <FaDocker className="w-8 h-8 text-[#2496ED]" />, name: 'Docker' },
  { icon: <FaGithub className="w-8 h-8 text-black dark:text-white" />, name: 'GitHub' },
];

export default function About() {
  return (
    <section id="about" className="section bg-section">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium text-primary">À PROPOS DE MOI</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Mon parcours et mes compétences</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-primary rounded-2xl -z-10"></div>
              <div className="relative bg-card rounded-2xl p-6 shadow-lg">
                <h3 className="text-2xl font-bold mb-4">Qui suis-je ?</h3>
                <p className="mb-4">
                  Je m'appelle Ouiam El Kansouli, une développeuse Full Stack passionnée par la création d'applications web et mobiles performantes et élégantes. Mon parcours en MIAGE à l'EMSI m'a permis d'acquérir des compétences solides en développement logiciel et en gestion des systèmes d'information.
                </p>
                <p className="mb-6">
                  J'aime résoudre des problèmes complexes et créer des solutions innovantes qui améliorent la vie des utilisateurs. Je suis constamment à la recherche de nouveaux défis et d'opportunités d'apprentissage pour approfondir mes compétences.
                </p>
                
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <FiAward className="text-primary mr-2" />
                    <span className="font-medium">5+ Projets</span>
                  </div>
                  <div className="h-6 w-px bg-gray-200 dark:bg-gray-700"></div>
                  <div className="flex items-center">
                    <FiCode className="text-primary mr-2" />
                    <span className="font-medium">3+ Ans d'expérience</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-bold mb-6">Technologies que j'utilise</h3>
              <div className="flex flex-wrap gap-4">
                {techIcons.map((tech, index) => (
                  <motion.div
                    key={index}
                    className="p-3 bg-card rounded-lg shadow-md flex items-center justify-center"
                    whileHover={{ y: -5, transition: { duration: 0.2 } }}
                    title={tech.name}
                  >
                    {tech.icon}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="space-y-8">
            {skills.map((skill, index) => (
              <motion.div 
                key={skill.name}
                className="card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 mr-4 rounded-lg bg-primary/10 text-primary">
                    {skill.icon}
                  </div>
                  <h3 className="text-xl font-bold">{skill.name}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 p-8 rounded-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold mb-4">Toujours en quête de nouveaux défis</h3>
          <p className="max-w-2xl mx-auto mb-6">
            Je suis constamment à la recherche d'opportunités pour mettre mes compétences au service de projets innovants. Si vous avez un projet en tête ou si vous souhaitez discuter de développement web, n'hésitez pas à me contacter !
          </p>
          <a 
            href="#contact" 
            className="btn btn-primary inline-flex items-center"
          >
            Discutons de votre projet
            <FiArrowRight className="ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
