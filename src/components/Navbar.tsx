import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-zinc-950/70 border-b border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              strimee+
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#platforms" className="text-gray-300 hover:text-white transition-colors">
              Plataformas
            </a>
            <a href="#catalog" className="text-gray-300 hover:text-white transition-colors">
              Catálogo
            </a>
            <a href="#plans" className="text-gray-300 hover:text-white transition-colors">
              Planos
            </a>
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 text-white font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all">
              ASSINAR AGORA
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <a href="#platforms" className="block text-gray-300 hover:text-white transition-colors">
              Plataformas
            </a>
            <a href="#catalog" className="block text-gray-300 hover:text-white transition-colors">
              Catálogo
            </a>
            <a href="#plans" className="block text-gray-300 hover:text-white transition-colors">
              Planos
            </a>
            <button className="w-full px-6 py-2 rounded-full bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 text-white font-semibold">
              ASSINAR AGORA
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
