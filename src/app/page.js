import Link from 'next/link';

export default function Home() {
  return (
    
    <main className="relative flex-grow flex flex-col items-center justify-center p-10 text-center min-h-[500px]">
      
      
      <img 
        src="/banner.png" 
        alt="Banner" 
        className="absolute inset-0 w-full h-full object-cover -z-10" 
      />
      
      
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      <h1 className="text-5xl font-itim text-white mb-6">
        Bienvenue sur LocaTunisie
      </h1>
      
      <p className="text-xl text-white max-w-2xl mb-10">
        Louez facilement des logements partout en Tunisie, à petits prix et en toute confiance.
      </p>

      <div className="flex gap-4">
        <Link 
          href="/logements" 
          className="bg-primary hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-lg transition-colors"
        >
          Voir les logements
        </Link>
        <Link 
          href="/contact" 
          className="bg-secondary hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
        >
          Contactez-nous
        </Link>
      </div>
    </main>
  );
}