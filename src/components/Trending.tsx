import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

const trendingShows = [
  'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1608889825146-8e3d3e13abf9?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1574267432644-f610d4ce523e?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=300&h=450&fit=crop',
  'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=300&h=450&fit=crop',
];

export default function Trending() {
  return (
    <section className="py-20 px-4 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Em alta
          </span>{' '}
          agora
        </h2>

        <Swiper
          modules={[Navigation, FreeMode]}
          spaceBetween={20}
          slidesPerView={2}
          navigation
          freeMode
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          className="trending-swiper"
        >
          {trendingShows.map((image, index) => (
            <SwiperSlide key={index}>
              <div className="group relative overflow-hidden rounded-lg">
                <img
                  src={image}
                  alt={`Trending ${index + 1}`}
                  className="w-full aspect-[2/3] object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
