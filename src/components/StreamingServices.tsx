import { useState } from 'react';
import { Tv, Film, Play, Video, Monitor, Radio } from 'lucide-react';

const services = [
  { name: 'Netflix', icon: Tv },
  { name: 'Prime Video', icon: Film },
  { name: 'Disney+', icon: Play },
  { name: 'HBO Max', icon: Video },
  { name: 'Apple TV+', icon: Monitor },
  { name: 'Paramount+', icon: Radio },
  { name: 'Peacock', icon: Tv },
  { name: 'Hulu', icon: Film },
  { name: 'Star+', icon: Play },
  { name: 'Crunchyroll', icon: Video },
  { name: 'Discovery+', icon: Monitor },
  { name: 'Globoplay', icon: Radio },
];

export default function StreamingServices() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-6">
          Menos custo,{' '}
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            mais controle
          </span>
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16">
          Todos os seus streamings favoritos em um só lugar
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group flex flex-col items-center justify-center p-8 bg-zinc-900 rounded-xl border border-zinc-800 transition-all duration-300"
                style={{
                  opacity: hoveredIndex === null || hoveredIndex === index ? 1 : 0.4,
                  transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
                }}
              >
                <Icon
                  size={48}
                  className="text-gray-500 group-hover:text-blue-400 transition-colors mb-3"
                />
                <span className="text-sm text-gray-400 group-hover:text-white transition-colors text-center">
                  {service.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
