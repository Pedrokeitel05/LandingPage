import { Play } from 'lucide-react';
import { motion } from 'framer-motion';

const thumbnails = [
  'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762527913/MV5BMTRhNTRhMzUtZDkwOC00NTM4LTk5MzEtOGM2ZWVhN2JmNDM0XkEyXkFqcGc._V1__vcbjek.jpg',
  'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762527913/Poster-Solo-Leveling-Season-1-91-5x61cm-Abystyle-GBYDCO705_dawcyn.webp',
  'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762527913/the-last-of-us-hbo-capa-vb6tkb01p3y0_hi7k7i.webp',
  'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762527913/Apple_TV_Serverance_key_art_graphic_header_4_1_show_home.jpg.og_o0oj39.jpg',
  'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762527912/images_hp1jwk.jpg',
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-start overflow-hidden font-['Arial']">
      {/* --- CAMADA DE FUNDO (Vídeo/Imagem) --- */}
      <div className="absolute inset-0 z-0">
        
        {/* Imagem Estática para Celulares */}
        <div 
          className="md:hidden absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "url('https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534532/adoslecente_atc2me.jpg')" 
          }}
        />

        {/* Vídeo para Desktop - Desfoque reduzido para 1.5px */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="hidden md:block w-full h-full object-cover blur-[1px] scale-105 opacity-100"
          poster="https://res.cloudinary.com/dajdn7nqw/image/upload/v1762534532/adoslecente_atc2me.jpg"
        >
          <source
            src="https://res.cloudinary.com/dajdn7nqw/video/upload/v1762544116/velozes_m4zxar.mp4"
            type="video/mp4"
          />
        </video>

        {/* Gradiente Horizontal - Ajustado para cobrir melhor o texto */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0E0E] via-[#0E0E0E] via-30% to-transparent"></div>
        
        {/* Gradiente Vertical */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E] via-[#0E0E0E]/40 to-transparent"></div>
      </div>

      {/* --- CONTEÚDO PRINCIPAL --- */}
      {/* Aumentei max-w para 1340px e ajustei pt para 240px para descer um pouco mais */}
      <div className="relative z-10 px-8 md:px-12 max-w-[1340px] mx-auto w-full h-full pt-[240px]">
        <div className="max-w-4xl">
          {/* Título */}
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            // Aumentei um pouco o tamanho da fonte para 72px em desktop
            className="text-5xl md:text-[72px] font-normal text-white mb-6 leading-[1.05] tracking-tighter"
          >
            Televisão ilimitada,
            <br />
            como você nunca viu.
          </motion.h1>

          {/* Descrição */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-[24px] text-gray-300 mb-24 max-w-2xl leading-snug"
          >
            A sua TV por assinatura Ilimitada. Sem cabos, sem decodificadores, sem enrolação.
          </motion.p>

          {/* Área Inferior */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-fit"
          >
            <p className="text-white text-lg font-bold mb-6">
              Filmes, Séries, Canais e muito mais
            </p>
            
            <div className="flex gap-5 mb-8">
              {thumbnails.map((thumb, index) => (
                <a
                  key={index}
                  href="#plans"
                  className="relative w-[210px] h-[120px] rounded-md overflow-hidden group cursor-pointer transition-all hover:scale-105 flex-shrink-0 block border border-white/10"
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-[2px] flex items-center justify-center group-hover:bg-white/30 transition-all border border-white/10">
                      <Play size={24} className="text-white fill-white ml-0.5" />
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex justify-between items-end w-[1130px]"> {/* Ajustado para a nova largura dos thumbs + gaps */}
               <p className="text-gray-300 text-[15px] max-w-[650px] leading-relaxed">
                Com o Kstream você vai ter acesso +10 mil canais ao vivo na sua Smart TV, tablet ou celular, incluindo Netflix, Amazon Prime, Viki, HBO Max, Disney+ Paramount.
               </p>
               <a href="#catalog" className="text-[15px] text-white underline-offset-4 hover:underline transition-all font-bold border-b-2 border-white/30 pb-0.5 cursor-pointer">
                  Explore nosso catálogo
               </a>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}