'use client';

import { motion } from 'framer-motion';
import { FiArrowRight, FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 md:pt-0 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full filter blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-primary/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="text-center lg:text-left"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={item} className="mb-6">
              <span className="inline-block px-4 py-1 text-sm font-medium rounded-full bg-primary/10 text-primary">
                Développeuse Full Stack
              </span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              variants={item}
            >
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Ouiam El Kansouli
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-text/80 mb-8 max-w-2xl mx-auto lg:mx-0"
              variants={item}
            >
              Je conçois et développe des applications web modernes avec une touche créative. 
              Passionnée par la résolution de problèmes complexes et la création d'expériences utilisateur exceptionnelles.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              variants={item}
            >
              <a 
                href="#contact" 
                className="btn btn-primary group"
              >
                Me contacter
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#projects" 
                className="btn btn-outline group"
              >
                Voir mes projets
                <svg 
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </a>
            </motion.div>
            
            <motion.div 
              className="mt-12 flex justify-center lg:justify-start space-x-6"
              variants={item}
            >
              <a 
                href="https://github.com/votrepseudo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text/60 hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={24} />
              </a>
              <a 
                href="https://linkedin.com/in/votrepseudo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text/60 hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={24} />
              </a>
              <a 
                href="https://twitter.com/votrepseudo" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text/60 hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter size={24} />
              </a>
              <a 
                href="mailto:votre@email.com" 
                className="text-text/60 hover:text-primary transition-colors"
                aria-label="Email"
              >
                <FiMail size={24} />
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="relative w-full max-w-lg mx-auto mt-12 lg:mt-0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="relative z-10 w-full aspect-square rounded-2xl overflow-hidden border-4 border-white dark:border-card shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20">
                {/* Placeholder pour votre photo de profil */}
                <div className="w-full h-full flex items-center justify-center bg-gray-100 dark:bg-gray-800">
                  <span className="text-4xl font-bold text-primary">OE</span>
                </div>
              </div>
            </div>
            
            {/* Éléments décoratifs */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-secondary/10 rounded-full -z-10"></div>
            
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 bg-white dark:bg-card p-4 rounded-xl shadow-lg hidden lg:block">
              <div className="text-sm font-medium text-text/80 mb-1">Disponible pour</div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                <span className="font-semibold">Nouveaux projets</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Indicateur de défilement */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <span className="text-sm text-text/60 mb-2">Défiler vers le bas</span>
        <div className="w-6 h-10 border-2 border-text/30 rounded-full flex justify-center p-1">
          <motion.div 
            className="w-1 h-2 bg-primary rounded-full"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
