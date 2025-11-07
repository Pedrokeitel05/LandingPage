import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const moviePosters = [
  'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=200&h=300&fit=crop',
  'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=200&h=300&fit=crop',
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-stars-in-space-background-1610-large.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/50 via-zinc-950/70 to-zinc-950"></div>
      </div>

      {moviePosters.map((poster, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2, duration: 0.8 }}
          className={`absolute hidden lg:block ${
            index === 0
              ? 'top-32 left-20'
              : index === 1
              ? 'top-40 right-32'
              : index === 2
              ? 'bottom-40 left-32'
              : 'bottom-32 right-20'
          }`}
        >
          <motion.img
            src={poster}
            alt="Movie"
            className="w-32 h-48 object-cover rounded-lg shadow-2xl"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
          />
        </motion.div>
      ))}

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance"
        >
          Televisão ilimitada, como você{' '}
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            nunca viu.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 mb-10"
        >
          A sua TV por assinatura Ilimitada. Sem cabos, sem enrolação.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="group px-8 py-4 rounded-full bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 text-white font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2">
            COMECE AGORA
            <ArrowRight
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
          <button className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-sm text-white font-semibold text-lg hover:bg-white/20 transition-all border border-white/20 flex items-center justify-center gap-2">
            <Play size={20} />
            Saiba mais
          </button>
        </motion.div>
      </div>
    </section>
  );
}
