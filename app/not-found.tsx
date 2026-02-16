import Link from 'next/link';
import { FiArrowLeft, FiHome, FiMail } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-primary/5 to-secondary/5 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-9xl font-bold text-primary/20 mb-4">404</h1>
        
        <h2 className="text-4xl font-bold text-text dark:text-white mb-6">Page non trouvée</h2>
        
        <p className="text-lg text-text/80 mb-8 max-w-2xl mx-auto">
          Oups ! Il semble que la page que vous recherchez n'existe pas ou a été déplacée.
          Ne vous inquiétez pas, vous pouvez retourner à l'accueil ou me contacter si vous pensez qu'il s'agit d'une erreur.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
          <Link 
            href="/" 
            className="btn btn-primary inline-flex items-center justify-center"
          >
            <FiHome className="mr-2" />
            Retour à l'accueil
          </Link>
          
          <Link 
            href="#contact" 
            className="btn btn-outline inline-flex items-center justify-center"
          >
            <FiMail className="mr-2" />
            Me contacter
          </Link>
        </div>
        
        <div className="mt-12">
          <Link 
            href="/" 
            className="inline-flex items-center text-primary hover:text-primary-dark transition-colors"
          >
            <FiArrowLeft className="mr-2" />
            Retour à la page précédente
          </Link>
        </div>
      </div>
      
      {/* Éléments décoratifs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        {[...Array(10)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-full bg-primary/10"
            style={{
              width: `${Math.random() * 200 + 50}px`,
              height: `${Math.random() * 200 + 50}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: 'translate(-50%, -50%)',
              filter: 'blur(40px)',
              opacity: 0.3,
            }}
          />
        ))}
      </div>
    </div>
  );
}
