import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Preciso de internet para assistir?',
    answer:
      'Sim, você precisa de conexão com a internet para fazer streaming. Porém, com o app você pode baixar conteúdos para assistir offline.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer:
      'Sim! No plano mensal, você pode cancelar a qualquer momento sem taxas adicionais. O plano vitalício é um pagamento único sem mensalidades.',
  },
  {
    question: 'Quantas pessoas podem assistir ao mesmo tempo?',
    answer:
      'No plano Basic, apenas 1 tela simultânea. No plano Premium Vitalício, até 4 pessoas podem assistir ao mesmo tempo em telas diferentes.',
  },
  {
    question: 'Qual a qualidade do streaming?',
    answer:
      'O plano Basic oferece qualidade HD (720p/1080p). O plano Premium Vitalício oferece qualidade 4K Ultra HD quando disponível.',
  },
  {
    question: 'Como funciona o plano vitalício?',
    answer:
      'É um pagamento único de R$ 183,90 e você terá acesso ilimitado para sempre, sem mensalidades. Você economiza muito comparado ao plano mensal.',
  },
  {
    question: 'Posso assistir em qualquer dispositivo?',
    answer:
      'Sim! Funciona em Smart TVs, computadores, tablets, smartphones, e dispositivos de streaming como Chromecast, Fire TV e Roku.',
  },
  {
    question: 'Há um período de teste gratuito?',
    answer:
      'Oferecemos 7 dias de garantia de reembolso. Se não ficar satisfeito, devolvemos seu dinheiro integralmente.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-zinc-900">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-6">
          Perguntas{' '}
          <span className="bg-gradient-to-r from-green-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Frequentes
          </span>
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16">
          Tire suas dúvidas sobre o strimee+
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-zinc-900 transition-colors"
              >
                <span className="text-lg font-semibold text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  size={24}
                  className={`text-gray-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
