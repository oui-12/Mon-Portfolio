'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { FiAlertTriangle, FiHome, FiRefreshCw } from 'react-icons/fi';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Error caught by error boundary:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-white p-4 dark:from-red-900/10 dark:to-gray-900">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-red-100 dark:bg-red-900/30 mb-6">
          <FiAlertTriangle className="w-10 h-10 text-red-500 dark:text-red-400" />
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Oups ! Une erreur est survenue
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          {error.message || 'Une erreur inattendue s\'est produite. Veuillez réessayer ou nous contacter si le problème persiste.'}
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => reset()}
            className="btn btn-primary inline-flex items-center justify-center"
          >
            <FiRefreshCw className="mr-2" />
            Réessayer
          </button>
          
          <Link 
            href="/" 
            className="btn btn-outline inline-flex items-center justify-center"
          >
            <FiHome className="mr-2" />
            Retour à l'accueil
          </Link>
        </div>
        
        {process.env.NODE_ENV === 'development' && (
          <div className="mt-12 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-left max-w-3xl mx-auto">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Détails de l'erreur :</h3>
            <pre className="text-sm text-red-600 dark:text-red-400 overflow-auto p-4 bg-white dark:bg-gray-900 rounded">
              {error.stack || error.message}
              {error.digest && `\n\nDigest: ${error.digest}`}
            </pre>
          </div>
        )}
      </div>
      
      {/* Décoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden opacity-10 dark:opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxkZWZzPjxwYXR0ZXJuIGlkPSJwYXR0ZXJuXzEiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMEg0MFY0MEgwWiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xMCAxMEgxMFYxMEgxMFpNMzAgMzBIMzBWMzBIMzBaTTEwIDMwSDEwVjMwSDEwWk0zMCAxMEgzMFYxMEgzMFpNMjAgMTBIMjBWMjBIMjBaTTEwIDIwSDEwVjEwSDBWNDBINDBWMzBIMzBWNDBIMjBWMzBIMTBWNDBIMFYzMEgxMFYyMFpNMzAgMjBIMzBWMTBINDBWMjBaTTIwIDQwVjMwSDMwVjQwWk0xMCAyMFYxMEg0MFYyMFoiIGZpbGw9IiNlZTBmMTkiIGZpbGwtb3BhY2l0eT0iMC4xIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI3BhdHRlcm5fMSkiLz48L3N2Zw==")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        />
      </div>
    </div>
  );
}
