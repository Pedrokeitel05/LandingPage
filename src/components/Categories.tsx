import { useState } from 'react';

const categories = [
  {
    name: 'Filmes',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=600&h=400&fit=crop',
  },
  {
    name: 'Doramas',
    image: 'https://images.unsplash.com/photo-1604659831198-100e6b5f57fe?w=600&h=400&fit=crop',
  },
  {
    name: 'Séries',
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=600&h=400&fit=crop',
  },
  {
    name: 'Animes',
    image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&h=400&fit=crop',
  },
  {
    name: 'Reality',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=400&fit=crop',
  },
  {
    name: 'Documentários',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=600&h=400&fit=crop',
  },
];

export default function Categories() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="catalog" className="py-20 px-4 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16 text-balance">
          Fique por dentro das suas{' '}
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            séries e filmes favoritos
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative h-64 overflow-hidden rounded-xl cursor-pointer transition-all duration-500"
              style={{
                transform:
                  hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white">
                  {category.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
