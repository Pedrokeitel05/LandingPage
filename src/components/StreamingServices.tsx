import { useState } from 'react';

const services = [
  { name: 'Paramount+', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536802/paramont_tnnji1.png' },
  { name: 'HBO Max', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536802/max_swadn1.png' },
  { name: 'Disney+', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536803/684f433b7e069a32bfcaa1df_streams_logos-10_zkka3v.avif' },
  { name: 'Prime Video', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536799/primevideo_cmjp27.png' },
  { name: 'Netflix', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536797/netflix_yusmgq.png' },
  { name: 'Telecine', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536797/telecine_fir9su.png' },
  { name: 'Looke', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536796/loocke_vpo1tf.png' },
  { name: 'Crunchyroll', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536794/chunchyroll_uxl5kt.png' },
  { name: 'Rakuten Viki', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536794/rakuten_mbsefx.png' },
  { name: 'Apple TV+', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536793/apple_z7vogl.png' },
  // Troquei para uma URL pública do Premiere que geralmente tem fundo transparente e funciona bem com filtros
  { name: 'Premiere', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762539209/premiere_l4mqsv.png' },
  { name: '+18', logo: 'https://res.cloudinary.com/dajdn7nqw/image/upload/v1762536792/18_jtfvhh.png' },
];

export default function StreamingServices() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-32 px-4 bg-[#0E0E0E] font-['Arial']">
      <div className="max-w-[1240px] mx-auto flex flex-col lg:flex-row gap-16 items-center">
        
        {/* Texto Lateral */}
        <div className="lg:w-1/3 text-left">
          <p className="text-[#666666] text-[13px] font-bold tracking-[0.2em] mb-4 uppercase">
            VOCÊ ECONOMIZA MUITO
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            <span className="bg-gradient-to-r from-[#8A00AD] to-[#1BA6EC] bg-clip-text text-transparent">
              Menos custo,
            </span>
            <br />
            mais controle.
            <br />
            Tudo no mesmo lugar.
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Chega de pagar várias contas. Com o KStream você economiza <strong className="text-white">R$3.876</strong> por ano. Com uma única assinatura, você tem acesso a todos os streaming, pague uma leve todos.
          </p>
        </div>

        {/* Grid de Logos */}
        <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative h-[120px] md:h-[136px] w-full flex items-center justify-center p-6 bg-transparent rounded-xl border border-zinc-800 transition-all duration-300 hover:border-zinc-600"
              style={{
                opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.3,
              }}
            >
              <img
                src={service.logo}
                alt={service.name}
                // Filtros aplicados para garantir que logos coloridas ou pretas fiquem brancas
                className="max-w-[80%] max-h-[60%] object-contain brightness-0 invert opacity-70 group-hover:opacity-100 transition-all"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}