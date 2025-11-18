"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Play, Check, Star, Users, Zap, Shield, ChevronDown } from "lucide-react";

export default function CineFlexLanding() {
  const router = useRouter();
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setFaqOpen(faqOpen === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 py-16 sm:py-20">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-20"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-semibold mb-6 sm:mb-8 animate-pulse">
            <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
            Oferta Exclusiva por Tempo Limitado
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
            Transforme seu celular em um <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">cinema particular</span>
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            Assista a filmes e séries ilimitados com o <span className="font-bold text-white">CineFlex</span> e descubra um mundo de entretenimento sem igual!
          </p>

          <p className="text-base sm:text-lg text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            Com o CineFlex, você tem acesso instantâneo a um catálogo vasto e atualizado, sem taxas extras ou anúncios indesejados.
          </p>

          <button 
            onClick={() => router.push("/login")}
            className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full text-base sm:text-xl font-bold shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2 sm:gap-3 mx-auto"
          >
            <Play className="w-5 h-5 sm:w-6 sm:h-6 group-hover:scale-110 transition-transform" />
            Assinar Agora - 3 Dias Grátis
          </button>

          <p className="text-xs sm:text-sm text-gray-400 mt-4 px-4">
            ✓ Sem compromisso • ✓ Cancele quando quiser • ✓ Garantia de reembolso
          </p>
        </div>
      </section>

      {/* Problema/Dor */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-black/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 px-2">
            Cansado de pagar múltiplas assinaturas?
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl sm:rounded-2xl p-6 sm:p-8">
              <p className="text-base sm:text-lg md:text-xl text-gray-300">
                😤 Frustrado com anúncios que interrompem sua maratona de séries?
              </p>
            </div>
            <div className="bg-red-900/20 border border-red-500/30 rounded-xl sm:rounded-2xl p-6 sm:p-8">
              <p className="text-base sm:text-lg md:text-xl text-gray-300">
                💸 Pagando caro e ainda não encontra o que deseja assistir?
              </p>
            </div>
          </div>

          <p className="text-lg sm:text-xl md:text-2xl text-white font-semibold px-4">
            O CineFlex entende suas necessidades e oferece uma solução completa para que você aproveite seu tempo de lazer sem preocupações.
          </p>
        </div>
      </section>

      {/* Solução */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-purple-900/50 to-pink-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-2">
              A Revolução no Consumo de Entretenimento
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              O CineFlex é mais do que um simples aplicativo de streaming; é a revolução no consumo de entretenimento. Com tecnologia de ponta, garantimos uma transmissão sem interrupções, qualidade de imagem em alta definição e um catálogo que atende a todos os gostos.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Acesso Imediato</h3>
              <p className="text-sm sm:text-base text-gray-300">
                Sem filas ou esperas; comece a assistir no momento em que abrir o app.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                <Shield className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Sem Anúncios</h3>
              <p className="text-sm sm:text-base text-gray-300">
                Desfrute de conteúdo sem interrupções comerciais.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                <Star className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Atualizações Constantes</h3>
              <p className="text-sm sm:text-base text-gray-300">
                Novos lançamentos adicionados regularmente para você estar sempre atualizado.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 hover:bg-white/10 transition-all duration-300 hover:scale-105">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6">
                <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Qualidade Superior</h3>
              <p className="text-sm sm:text-base text-gray-300">
                Imagens e sons em alta definição para uma experiência cinematográfica.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* O Que Vai Receber */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-black/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-12 sm:mb-16 px-2">
            O Que Você Vai Receber
          </h2>

          <div className="space-y-4 sm:space-y-6">
            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Assinatura Mensal do CineFlex</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Acesso completo ao catálogo por um preço acessível.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Acesso a Conteúdos Exclusivos</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Séries e filmes que você não encontra em nenhum outro lugar.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Suporte Prioritário</h3>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Equipe dedicada para resolver qualquer dúvida ou problema rapidamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-12 sm:mb-16 px-2">
            O Que Nossos Clientes Dizem
          </h2>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-base sm:text-lg text-gray-300 mb-4 sm:mb-6 italic">
                "Desde que assinei o CineFlex, minha experiência de assistir filmes em casa mudou completamente."
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">João S.</p>
                  <p className="text-gray-400 text-xs sm:text-sm">Cliente há 6 meses</p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl p-6 sm:p-8">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-base sm:text-lg text-gray-300 mb-4 sm:mb-6 italic">
                "A qualidade de imagem é impressionante, e o catálogo é sempre atualizado com os lançamentos mais recentes."
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm sm:text-base">Maria L.</p>
                  <p className="text-gray-400 text-xs sm:text-sm">Cliente há 1 ano</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Garantia + Bônus */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-black/50">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-2 border-green-500/50 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center mb-8 sm:mb-12">
            <Shield className="w-16 h-16 sm:w-20 sm:h-20 text-green-400 mx-auto mb-4 sm:mb-6" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 px-2">
              Garantia de Satisfação Total
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 mb-3 sm:mb-4 px-4">
              Experimente o CineFlex por <span className="font-bold text-white">3 dias sem compromisso</span>.
            </p>
            <p className="text-base sm:text-lg text-gray-400 px-4">
              Se não ficar satisfeito, garantimos o reembolso total. Risco zero para você!
            </p>
          </div>

          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 border-2 border-yellow-500/50 rounded-2xl sm:rounded-3xl p-8 sm:p-12 text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-500 text-black px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-bold mb-4 sm:mb-6">
              🎁 BÔNUS EXCLUSIVO
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4 sm:mb-6 px-2">
              Assinantes nos Próximos 30 Dias Receberão
            </h3>
            <p className="text-xl sm:text-2xl text-yellow-400 font-bold mb-3 sm:mb-4">
              + 1 MÊS ADICIONAL GRÁTIS
            </p>
            <p className="text-base sm:text-lg text-gray-300 px-4">
              Oferta limitada • Aproveite antes que acabe!
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-12 sm:mb-16 px-2">
            Perguntas Frequentes
          </h2>

          <div className="space-y-3 sm:space-y-4">
            {[
              {
                question: "Preciso de uma Smart TV para usar o CineFlex?",
                answer: "Não. O CineFlex é compatível com smartphones, tablets e computadores."
              },
              {
                question: "Posso assistir em mais de um dispositivo ao mesmo tempo?",
                answer: "Sim. Nossa assinatura permite múltiplos dispositivos simultâneos."
              },
              {
                question: "Há taxas adicionais além da assinatura mensal?",
                answer: "Não. Sem taxas extras ou custos ocultos."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="text-base sm:text-lg font-semibold text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 sm:w-6 sm:h-6 text-purple-400 flex-shrink-0 transition-transform ${
                      faqOpen === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {faqOpen === index && (
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <p className="text-sm sm:text-base text-gray-300">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-purple-900 via-black to-pink-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 leading-tight px-2">
            Não perca mais tempo e dinheiro com outras plataformas
          </h2>
          
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-8 sm:mb-12 px-4">
            Assine agora o CineFlex e transforme sua forma de assistir filmes e séries!
          </p>

          <button 
            onClick={() => router.push("/login")}
            className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-10 sm:px-16 py-5 sm:py-6 rounded-full text-lg sm:text-2xl font-bold shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-3 sm:gap-4 mx-auto mb-6 sm:mb-8"
          >
            <Play className="w-6 h-6 sm:w-8 sm:h-8 group-hover:scale-110 transition-transform" />
            Começar Agora - 3 Dias Grátis
          </button>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-sm sm:text-base text-gray-300 px-4">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
              <span>Sem compromisso</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
              <span>Cancele quando quiser</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
              <span>Garantia de reembolso</span>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl sm:rounded-2xl">
            <p className="text-lg sm:text-xl text-white font-semibold mb-3 sm:mb-4 px-2">
              Com o CineFlex, você tem acesso imediato ao melhor do entretenimento, sem complicações e com a garantia de satisfação.
            </p>
            <p className="text-base sm:text-lg text-purple-400 font-bold px-2">
              Assine hoje mesmo e aproveite nossa oferta exclusiva antes que acabe!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 sm:py-8 px-4 sm:px-6 bg-black/80 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-sm sm:text-base text-gray-400">
          <p>© 2024 CineFlex. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
