import { Tv, Monitor, Smartphone, Tablet, Chrome, Flame } from 'lucide-react';

const platforms = [
  { name: 'Samsung', icon: Tv },
  { name: 'LG', icon: Monitor },
  { name: 'Android TV', icon: Smartphone },
  { name: 'Roku', icon: Tablet },
  { name: 'Chrome', icon: Chrome },
  { name: 'Fire TV', icon: Flame },
];

export default function Platforms() {
  return (
    <section id="platforms" className="py-20 px-4 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-16">
          Instale o{' '}
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            strimee+
          </span>{' '}
          na sua SmartTV...
        </h2>

        <div className="flex flex-wrap justify-center items-center gap-12">
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="group flex flex-col items-center gap-3 transition-all"
            >
              <div className="w-20 h-20 flex items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-blue-500 group-hover:bg-zinc-800 transition-all">
                <platform.icon
                  size={40}
                  className="text-gray-500 group-hover:text-blue-400 transition-colors"
                />
              </div>
              <span className="text-gray-400 group-hover:text-white transition-colors text-sm">
                {platform.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
