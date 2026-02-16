export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-gray-900 z-50">
      <div className="flex flex-col items-center">
        <div className="relative">
          {/* Animation de chargement personnalisée */}
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          
          {/* Logo ou icône au centre */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-primary rounded-full"></div>
          </div>
        </div>
        
        <p className="mt-4 text-lg font-medium text-text dark:text-white">Chargement...</p>
      </div>
    </div>
  );
}
