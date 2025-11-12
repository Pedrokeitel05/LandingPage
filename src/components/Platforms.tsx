const platforms = [
  {
    name: 'Samsung',
    logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762531179/samsung_p2xg69.png',
    className: 'h-4 md:h-6'
  },
  {
    name: 'LG',
    logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762531179/LG_feuvqr.png',
    className: 'h-6 md:h-8'
  },
  {
    name: 'Android',
    logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762531179/android_zisapa.png',
    className: 'h-7 md:h-9'
  },
  {
    name: 'Amazon',
    logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762531180/amazon_i3bbng.png',
    className: 'h-5 md:h-7 mt-2'
  },
  {
    name: 'Roku',
    logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762531181/Roku_txsazv.png',
    className: 'h-5 md:h-7'
  },
  {
    name: 'Chrome',
    logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762531180/Crome_qhzcdn.png',
    className: 'h-7 md:h-9'
  },
];

export default function Platforms() {
  return (
    <section id="platforms" className="py-32 px-4 bg-[#0E0E0E] font-['Arial']">
      <div className="max-w-5xl mx-auto text-center">
        {/* Subtítulo Superior */}
        <p className="text-[#666666] text-[13px] font-bold tracking-[0.2em] mb-4 uppercase">
          FAÇA O DOWNLOAD
        </p>

        {/* Título Principal */}
        <h2 className="text-4xl md:text-[46px] font-bold text-white mb-24 leading-tight tracking-tight">
          {/* Aplicando o gradiente APENAS em "Instale o KStream" */}
          <span className="bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent">
            Instale o KStream
          </span>{' '}
          na sua SmartTV,
          <br />
          celular ou qualquer outro dispositivo.
        </h2>

        {/* Logos das Plataformas */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 px-4">
          {platforms.map((platform) => (
            <div key={platform.name} className="relative group">
              <img
                src={platform.logo}
                alt={platform.name}
                // Como as imagens já são brancas, basta controlar a opacidade
                className={`${platform.className} w-auto object-contain transition-all duration-300 opacity-30 group-hover:opacity-100`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}