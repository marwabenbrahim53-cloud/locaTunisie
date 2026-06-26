import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 h-20 flex justify-between items-center">
        
        
        <Link href="/" className="text-2xl font-bold text-custom-primary tracking-wide no-underline">
          LocaTunisie
        </Link>

        
        <div className="flex items-center gap-8 text-sm font-semibold text-gray-600">
          <Link href="/" className="hover:text-custom-secondary transition-colors no-underline">
            Accueil
          </Link>
          <Link href="/logements" className="hover:text-custom-secondary transition-colors no-underline">
            Logements
          </Link>
          <Link href="/inscription" className="hover:text-custom-secondary transition-colors no-underline">
            Inscription
          </Link>
          <Link href="/contact" className="hover:text-custom-secondary transition-colors no-underline">
            Contact
          </Link>
        </div>

        
        <div>
          <button className="bg-custom-primary hover:bg-yellow-600 text-white font-bold px-6 py-2.5 rounded-lg shadow-sm transition-all text-sm">
            Connexion
          </button>
        </div>
        
      </div>
    </nav>
  );
}