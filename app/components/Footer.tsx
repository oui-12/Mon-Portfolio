'use client';

import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import Link from 'next/link';

const socialLinks = [
  {
    name: 'GitHub',
    icon: <FiGithub className="w-5 h-5" />,
    url: 'https://github.com/votrepseudo',
  },
  {
    name: 'LinkedIn',
    icon: <FiLinkedin className="w-5 h-5" />,
    url: 'https://linkedin.com/in/votrepseudo',
  },
  {
    name: 'Twitter',
    icon: <FiTwitter className="w-5 h-5" />,
    url: 'https://twitter.com/votrepseudo',
  },
  {
    name: 'Email',
    icon: <FiMail className="w-5 h-5" />,
    url: 'mailto:contact@ouiamelkansouli.com',
  },
];

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { name: 'Accueil', href: '#home' },
      { name: 'À propos', href: '#about' },
      { name: 'Parcours', href: '#experience' },
      { name: 'Projets', href: '#projects' },
      { name: 'Compétences', href: '#skills' },
      { name: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Liens utiles',
    links: [
      { name: 'Mon CV', href: '/cv-ouiam-elkansouli.pdf' },
      { name: 'Blog', href: 'https://blog.ouiamelkansouli.com' },
      { name: 'Mentions légales', href: '/mentions-legales' },
      { name: 'Politique de confidentialité', href: '/confidentialite' },
    ],
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link href="#" className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Ouiam.
            </Link>
            <p className="mt-4 text-text/70">
              Développeuse Full Stack passionnée par la création d'expériences web exceptionnelles et innovantes.
            </p>
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-text/70 hover:bg-primary hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {footerLinks.map((column, index) => (
            <motion.div
              key={column.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-text/70 hover:text-primary transition-colors flex items-center"
                      target={link.href.startsWith('http') ? '_blank' : '_self'}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    >
                      {link.name}
                      {link.href.startsWith('http') && (
                        <svg className="w-3.5 h-3.5 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-text/70 mb-4">
              Abonnez-vous à ma newsletter pour recevoir des mises à jour sur mes projets et articles.
            </p>
            <form className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all flex-grow"
                required
              />
              <button
                type="submit"
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors whitespace-nowrap"
              >
                S'abonner
              </button>
            </form>
          </motion.div>
        </div>

        <div className="border-t border-gray-100 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text/60 text-sm">
            © {new Date().getFullYear()} Ouiam El Kansouli. Tous droits réservés.
          </p>
          
          <div className="flex items-center mt-4 md:mt-0">
            <span className="text-text/60 text-sm mr-4">Fait avec ❤️ au Maroc</span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-text/70 hover:bg-primary hover:text-white transition-colors"
              aria-label="Revenir en haut"
            >
              <FiArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
