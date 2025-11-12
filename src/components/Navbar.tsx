import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center pointer-events-none font-['Arial']">
      {/* Mudei border-white para border-white/20 para ficar visualmente mais fino */}
      <nav className="pointer-events-auto bg-[#0E0E0E] py-3 pl-6 pr-2 rounded-full flex items-center shadow-2xl border-[0.5px] border-white/20">
        
        <div className="hidden md:flex items-center gap-16">
          {/* Logo KStream */}
          <div className="flex items-center flex-shrink-0">
            <span className="flex items-center justify-center bg-white text-[#0E0E0E] h-[26px] w-[26px] rounded-[4px] mr-1.5 font-bold text-[20px] leading-none">
              K
            </span>
            <span className="text-white text-[20px] leading-none pt-[3px]">stream</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-[13px] font-normal text-white">
            <a href="#platforms" className="hover:opacity-80 transition-opacity">Plataformas</a>
            <a href="#catalog" className="hover:opacity-80 transition-opacity">Catálogo</a>
            <a href="#plans" className="hover:opacity-80 transition-opacity">Planos</a>
          </div>

          {/* Botão */}
          <div className="flex-shrink-0">
            {/* Alterado para 'a' tag e removida a classe 'tracking-wider' para simplificar o estilo bold. Adicionado 'font-extrabold' para garantir negrito. */}
            <a
              href="#plans"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] text-white text-[11.6px] font-extrabold uppercase hover:opacity-90 transition-opacity border-[1.5px] border-white"
            >
              ASSINAR AGORA
            </a>
          </div>
        </div>

        {/* Mobile - Simplificado */}
        <div className="flex md:hidden items-center justify-between w-full gap-4 px-4">
          <div className="flex items-center">
             <span className="bg-white text-[#0E0E0E] px-1.5 rounded-sm mr-1 font-bold">K</span>
             <span className="text-white font-bold pt-[2px]">Stream</span>
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>
    </div>
  );
}