'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { FaReact, FaNodeJs, FaDatabase } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiTailwindcss, SiMongodb, SiGraphql } from 'react-icons/si';

const projects = [
  {
    id: 1,
    title: 'SIGAP - Gestion des Présences',
    description: 'Système de gestion automatisée des présences avec reconnaissance faciale, intégrant une application mobile et un tableau de bord administratif. Développé avec React Native, Node.js et MongoDB.',
    tags: ['React Native', 'Node.js', 'MongoDB', 'Face Recognition'],
    image: '/projects/sigap.jpg',
    github: 'https://github.com/votrepseudo/sigap',
    demo: 'https://sigap-demo.com',
    featured: true,
    tech: [
      { icon: <FaReact className="w-5 h-5 text-[#61DAFB]" />, name: 'React Native' },
      { icon: <FaNodeJs className="w-5 h-5 text-[#68A063]" />, name: 'Node.js' },
      { icon: <SiMongodb className="w-5 h-5 text-[#47A248]" />, name: 'MongoDB' },
    ]
  },
  {
    id: 2,
    title: 'Dashboard Administratif',
    description: 'Tableau de bord complet pour la gestion scolaire avec visualisation des notes, emplois du temps et statistiques. Développé avec Next.js et Tailwind CSS.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Chart.js'],
    image: '/projects/dashboard.jpg',
    github: 'https://github.com/votrepseudo/school-dashboard',
    demo: 'https://school-dashboard-demo.com',
    featured: true,
    tech: [
      { icon: <SiNextdotjs className="w-5 h-5 text-black dark:text-white" />, name: 'Next.js' },
      { icon: <SiTypescript className="w-5 h-5 text-[#3178C6]" />, name: 'TypeScript' },
      { icon: <SiTailwindcss className="w-5 h-5 text-[#38BDF8]" />, name: 'Tailwind CSS' },
    ]
  },
  {
    id: 3,
    title: 'Réseau Social Étudiant',
    description: 'Plateforme de mise en relation pour les étudiants avec messagerie en temps réel et partage de ressources éducatives.',
    tags: ['React', 'GraphQL', 'Apollo', 'MongoDB'],
    image: '/projects/social-network.jpg',
    github: 'https://github.com/votrepseudo/student-network',
    demo: 'https://student-network-demo.com',
    featured: false,
    tech: [
      { icon: <FaReact className="w-5 h-5 text-[#61DAFB]" />, name: 'React' },
      { icon: <SiGraphql className="w-5 h-5 text-[#E10098]" />, name: 'GraphQL' },
      { icon: <FaDatabase className="w-5 h-5 text-[#336791]" />, name: 'PostgreSQL' },
    ]
  },
  {
    id: 4,
    title: 'Application de Gestion de Projets',
    description: 'Outil de gestion de projets avec suivi des tâches, gestion des équipes et rapports en temps réel. Développé avec MERN Stack.',
    tags: ['MongoDB', 'Express', 'React', 'Node.js'],
    image: '/projects/project-management.jpg',
    github: 'https://github.com/votrepuso/project-management-app',
    demo: 'https://project-management-demo.com',
    featured: false,
    tech: [
      { icon: <FaReact className="w-5 h-5 text-[#61DAFB]" />, name: 'React' },
      { icon: <FaNodeJs className="w-5 h-5 text-[#68A063]" />, name: 'Node.js' },
      { icon: <SiMongodb className="w-5 h-5 text-[#47A248]" />, name: 'MongoDB' },
    ]
  },
];

const ProjectCard = ({ project, index }: { project: any, index: number }) => {
  return (
    <motion.div 
      className="group relative overflow-hidden rounded-2xl bg-card border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <div className="h-48 bg-gray-100 dark:bg-gray-800 overflow-hidden">
        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
          <FiCode className="w-16 h-16 text-primary/30" />
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xl font-bold">{project.title}</h3>
          {project.featured && (
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
              Projet phare
            </span>
          )}
        </div>
        
        <p className="text-text/70 mb-4">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string, i: number) => (
            <span 
              key={i}
              className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-text/70"
            >
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-2">
            {project.tech.map((tech: any, i: number) => (
              <div key={i} className="tooltip" data-tip={tech.name}>
                {tech.icon}
              </div>
            ))}
          </div>
          
          <div className="flex items-center space-x-3">
            {project.github && (
              <a 
                href={project.github} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Voir le code sur GitHub"
              >
                <FiGithub className="w-5 h-5" />
              </a>
            )}
            {project.demo && (
              <a 
                href={project.demo} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Voir la démo"
              >
                <FiExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="section">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-medium text-primary">MES PROJETS</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Travaux récents</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </motion.div>

        {featuredProjects.length > 0 && (
          <>
            <h3 className="text-2xl font-bold mb-8">Projets Phares</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          </>
        )}

        {otherProjects.length > 0 && (
          <>
            <h3 className="text-2xl font-bold mb-8">Autres Projets</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
              
              {/* Project de démonstration supplémentaire */}
              <motion.div 
                className="group relative overflow-hidden rounded-2xl bg-card border-2 border-dashed border-gray-300 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 flex flex-col items-center justify-center p-8 text-center min-h-[400px]"
                whileHover={{ scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <FiCode className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Votre Projet Ici</h3>
                <p className="text-text/70 mb-6 max-w-xs">
                  Vous avez un projet en tête ? Je serais ravie de vous aider à le concrétiser.
                </p>
                <a 
                  href="#contact" 
                  className="btn btn-outline group"
                >
                  Discutons-en
                  <FiExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>
          </>
        )}

        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-lg mb-6">Vous souhaitez voir plus de projets ?</p>
          <a 
            href="https://github.com/votrepseudo" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary inline-flex items-center"
          >
            Voir mon GitHub
            <FiGithub className="ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
