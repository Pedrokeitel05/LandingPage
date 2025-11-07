import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Basic',
    price: 'R$ 39,90',
    period: 'mensal',
    features: [
      'Acesso em 1 tela',
      'Qualidade HD',
      'Catálogo completo',
      'Cancele quando quiser',
      'Suporte por email',
    ],
    highlighted: false,
  },
  {
    name: 'Premium Vitalício',
    price: 'R$ 183,90',
    period: 'pagamento único',
    features: [
      'Acesso em 4 telas simultâneas',
      'Qualidade 4K Ultra HD',
      'Catálogo completo + exclusivos',
      'Download ilimitado',
      'Suporte prioritário 24/7',
      'Sem mensalidades para sempre',
    ],
    highlighted: true,
    badge: 'MELHOR VALOR',
  },
];

export default function Plans() {
  return (
    <section id="plans" className="py-20 px-4 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-6">
          Escolha o{' '}
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            plano ideal
          </span>{' '}
          para você
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16">
          Sem taxas ocultas. Cancele quando quiser.
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl border-2 transition-all ${
                plan.highlighted
                  ? 'border-blue-500 bg-gradient-to-br from-zinc-900 to-blue-950/30 scale-105'
                  : 'border-zinc-800 bg-zinc-950 hover:border-zinc-700'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-2 px-4 py-1 bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 rounded-full text-white text-sm font-bold">
                    <Star size={16} fill="currentColor" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl font-bold text-white">
                    {plan.price}
                  </span>
                </div>
                <p className="text-gray-400 mt-2">{plan.period}</p>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="mt-1">
                      <Check
                        size={20}
                        className={
                          plan.highlighted
                            ? 'text-blue-400'
                            : 'text-green-400'
                        }
                      />
                    </div>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-semibold text-lg transition-all ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 text-white hover:shadow-2xl hover:shadow-blue-500/50'
                    : 'bg-white text-zinc-950 hover:bg-gray-100'
                }`}
              >
                ASSINAR {plan.name.toUpperCase()}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
