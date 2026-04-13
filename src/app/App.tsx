import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Check, X, Star, Clock, ShieldCheck, Zap, Target, Book, Award, ChevronDown } from "lucide-react";

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 3,
    minutes: 27,
    seconds: 45
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-3 items-center justify-center">
      <Clock className="w-5 h-5 text-[#C9A24A]" />
      <div className="flex gap-2">
        <div className="bg-black border border-[#C9A24A]/20 px-3 py-2 rounded">
          <span className="text-[#C9A24A] font-mono" style={{ fontSize: '20px', fontWeight: 700 }}>{String(timeLeft.hours).padStart(2, '0')}</span>
        </div>
        <span className="text-[#C9A24A]" style={{ fontSize: '20px' }}>:</span>
        <div className="bg-black border border-[#C9A24A]/20 px-3 py-2 rounded">
          <span className="text-[#C9A24A] font-mono" style={{ fontSize: '20px', fontWeight: 700 }}>{String(timeLeft.minutes).padStart(2, '0')}</span>
        </div>
        <span className="text-[#C9A24A]" style={{ fontSize: '20px' }}>:</span>
        <div className="bg-black border border-[#C9A24A]/20 px-3 py-2 rounded">
          <span className="text-[#C9A24A] font-mono" style={{ fontSize: '20px', fontWeight: 700 }}>{String(timeLeft.seconds).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}

// CTA Button Component
function CTAButton({ children, primary = false }: { children: React.ReactNode, primary?: boolean }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`px-8 py-4 rounded-sm transition-all duration-300 ${
        primary
          ? 'bg-[#C9A24A] text-black shadow-lg shadow-[#C9A24A]/20 hover:shadow-xl hover:shadow-[#C9A24A]/30'
          : 'bg-white text-black hover:bg-[#C9A24A] hover:text-black'
      }`}
      style={{ fontSize: '18px', fontWeight: 600, fontFamily: 'Inter, sans-serif' }}
    >
      {children}
    </motion.button>
  );
}

// FAQ Item Component
function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#C9A24A]/20 py-6">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left"
      >
        <span style={{ fontSize: '20px', fontWeight: 600, fontFamily: 'Inter, sans-serif' }} className="text-white">{question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-6 h-6 text-[#C9A24A]" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="mt-4 text-white/70" style={{ fontSize: '16px', fontFamily: 'Inter, sans-serif', lineHeight: 1.7 }}>
          {answer}
        </p>
      </motion.div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white" style={{ fontFamily: 'Inter, sans-serif' }}>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#C9A24A] rounded-full blur-[120px]"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#C9A24A] rounded-full blur-[120px]"></div>
        </div>

        <div className="relative max-w-5xl mx-auto text-center z-10">
          {/* Discount Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6"
          >
            <div className="bg-[#C9A24A] text-black px-6 py-2 rounded-full" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.5px' }}>
              🔥 70% OFF HOJE
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white mb-6"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(48px, 8vw, 96px)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.02em'
            }}
          >
            INGLÊS<br />DESTRAVADO
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-white/80 mb-8 max-w-2xl mx-auto"
            style={{ fontSize: '24px', fontFamily: 'Inter, sans-serif', lineHeight: 1.5 }}
          >
            O método para brasileiros começarem a <span className="text-[#C9A24A]">falar inglês em 7 dias</span>
          </motion.p>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mb-8"
          >
            {[
              { icon: Book, text: '100 palavras essenciais' },
              { icon: Target, text: '7 dias de plano' },
              { icon: Zap, text: 'Situações reais' },
              { icon: Award, text: 'Método prático' }
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/5 border border-[#C9A24A]/30 px-5 py-3 rounded-sm backdrop-blur-sm">
                <badge.icon className="w-5 h-5 text-[#C9A24A]" />
                <span style={{ fontSize: '15px', fontWeight: 500 }}>{badge.text}</span>
              </div>
            ))}
          </motion.div>

          {/* Emotional Line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-white/60 italic mb-10"
            style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif' }}
          >
            "Você não precisa aprender tudo. Precisa aprender o que destrava primeiro."
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mb-8"
          >
            <CTAButton primary>
              👉 Quero destravar meu inglês agora
            </CTAButton>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <p className="text-white/60 mb-4" style={{ fontSize: '14px' }}>Oferta expira em:</p>
            <CountdownTimer />
          </motion.div>
        </div>

        {/* Decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"></div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="px-6 py-24 bg-gradient-to-b from-black to-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              Por que você ainda não fala inglês?
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Pain Points */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {[
                'Você estudou e mesmo assim trava',
                'Você entende, mas não fala',
                'Você acha que precisa ser perfeito',
                'Você consome conteúdo, mas não usa'
              ].map((pain, i) => (
                <div key={i} className="flex items-start gap-4 bg-white/5 border border-red-500/20 p-6 rounded-sm">
                  <X className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                  <p style={{ fontSize: '18px', fontWeight: 500 }} className="text-white/90">{pain}</p>
                </div>
              ))}
            </motion.div>

            {/* Contrast Block */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-[#C9A24A]/10 to-transparent border border-[#C9A24A]/30 p-8 rounded-sm"
            >
              <div className="space-y-6 mb-8">
                <div className="pb-4 border-b border-[#C9A24A]/20">
                  <p className="text-[#C9A24A] mb-4" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '1px' }}>❌ ANTES</p>
                  <div className="space-y-3">
                    {['Estudo sem contexto', 'Medo de errar', 'Regras demais'].map((item, i) => (
                      <p key={i} className="text-white/60" style={{ fontSize: '16px' }}>{item}</p>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[#C9A24A] mb-4" style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '1px' }}>✅ DEPOIS</p>
                  <div className="space-y-3">
                    {['Uso real', 'Frases simples', 'Progresso rápido'].map((item, i) => (
                      <p key={i} className="text-white" style={{ fontSize: '16px', fontWeight: 600 }}>{item}</p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SOLUTION SECTION - THE METHOD */}
      <section className="px-6 py-24 bg-black relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"></div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              O Método <span className="text-[#C9A24A]">D.E.S.T.R.A.V.A.</span>
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto" style={{ fontSize: '20px', lineHeight: 1.6 }}>
              Você não aprende inglês decorando. Você aprende usando.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { letter: 'D', title: 'Decodificação', desc: 'Entenda o essencial' },
              { letter: 'E', title: 'Estrutura', desc: 'Construa frases simples' },
              { letter: 'S', title: 'Simulação', desc: 'Pratique situações' },
              { letter: 'T', title: 'Treino', desc: 'Repita até fluir' },
              { letter: 'R', title: 'Repetição', desc: 'Fixe o aprendizado' },
              { letter: 'A', title: 'Ativação', desc: 'Use no dia a dia' },
              { letter: 'V', title: 'Vocabulário', desc: '100 palavras essenciais' },
              { letter: 'A', title: 'Ação', desc: 'Fale desde o dia 1' }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-gradient-to-b from-white/5 to-transparent border border-[#C9A24A]/20 p-6 rounded-sm text-center group hover:border-[#C9A24A]/50 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-[#C9A24A]/10 border border-[#C9A24A] rounded-sm flex items-center justify-center group-hover:bg-[#C9A24A] transition-colors duration-300">
                  <span
                    className="text-[#C9A24A] group-hover:text-black transition-colors duration-300"
                    style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', fontWeight: 700 }}
                  >
                    {step.letter}
                  </span>
                </div>
                <h3 className="text-white mb-2" style={{ fontSize: '18px', fontWeight: 600 }}>{step.title}</h3>
                <p className="text-white/60" style={{ fontSize: '14px' }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT SECTION - 6 EBOOKS */}
      <section className="px-6 py-24 bg-gradient-to-b from-black to-[#0a0a0a]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-4"
          >
            <div className="inline-block bg-[#C9A24A] text-black px-4 py-1 rounded-full mb-6" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px' }}>
              BÔNUS INCLUSOS
            </div>
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              6 Ebooks Completos
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {[
              {
                title: 'Inglês Destravado',
                benefit: 'O método completo para falar em 7 dias',
                icon: '📖'
              },
              {
                title: 'Plano de 7 Dias',
                benefit: 'Passo a passo dia por dia',
                icon: '📅'
              },
              {
                title: 'Caderno de Exercícios',
                benefit: 'Pratique e fixe o conteúdo',
                icon: '✍️'
              },
              {
                title: 'Prompts para IA',
                benefit: 'Treine sozinho com inteligência artificial',
                icon: '🤖'
              },
              {
                title: 'Checklist 30 Dias',
                benefit: 'Acompanhe sua evolução',
                icon: '✅'
              },
              {
                title: 'Guia Anti-Travamento',
                benefit: 'Desbloqueie seu inglês para sempre',
                icon: '🔓'
              }
            ].map((ebook, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -12, scale: 1.02 }}
                className="bg-gradient-to-b from-white/10 to-white/5 border border-[#C9A24A]/30 p-8 rounded-sm group hover:border-[#C9A24A] hover:shadow-2xl hover:shadow-[#C9A24A]/20 transition-all duration-300"
              >
                {/* Mock cover */}
                <div className="mb-6 aspect-[3/4] bg-gradient-to-br from-[#C9A24A]/20 to-black border border-[#C9A24A]/50 rounded-sm flex items-center justify-center">
                  <span style={{ fontSize: '64px' }}>{ebook.icon}</span>
                </div>
                <h3 className="text-white mb-3 group-hover:text-[#C9A24A] transition-colors" style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>
                  {ebook.title}
                </h3>
                <p className="text-white/70" style={{ fontSize: '15px', lineHeight: 1.6 }}>
                  {ebook.benefit}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-24 bg-black relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"></div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              Como Funciona
            </h2>
          </motion.div>

          <div className="space-y-8">
            {[
              { number: '01', title: 'Aprenda 100 palavras essenciais', desc: 'Foque no vocabulário que realmente importa' },
              { number: '02', title: 'Monte frases simples', desc: 'Construa comunicação real desde o início' },
              { number: '03', title: 'Pratique situações reais', desc: 'Use o inglês em contextos do dia a dia' },
              { number: '04', title: 'Use no dia a dia', desc: 'Destrave e ganhe confiança permanente' }
            ].map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-8 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#C9A24A] to-[#C9A24A]/50 rounded-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span
                      className="text-black"
                      style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', fontWeight: 700 }}
                    >
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-white mb-2 group-hover:text-[#C9A24A] transition-colors" style={{ fontSize: '24px', fontWeight: 700 }}>
                    {step.title}
                  </h3>
                  <p className="text-white/70" style={{ fontSize: '16px', lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>
                {i < 3 && (
                  <div className="absolute left-10 mt-24 w-px h-12 bg-gradient-to-b from-[#C9A24A] to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRANSFORMATION SECTION */}
      <section className="px-6 py-24 bg-gradient-to-b from-black to-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              Sua Transformação
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Before */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-red-900/20 to-transparent border border-red-500/30 p-10 rounded-sm"
            >
              <div className="text-red-500 mb-6" style={{ fontSize: '48px' }}>❌</div>
              <h3 className="text-white mb-6" style={{ fontSize: '28px', fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>
                Antes
              </h3>
              <ul className="space-y-4">
                {['Travado', 'Medo de falar', 'Traduzindo tudo'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white/70" style={{ fontSize: '18px' }}>
                    <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* After */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-[#C9A24A]/20 to-transparent border border-[#C9A24A]/50 p-10 rounded-sm"
            >
              <div className="text-[#C9A24A]" style={{ fontSize: '48px' }}>✅</div>
              <h3 className="text-white mb-6" style={{ fontSize: '28px', fontWeight: 700, fontFamily: 'Playfair Display, serif' }}>
                Depois
              </h3>
              <ul className="space-y-4">
                {['Fala frases simples', 'Entende situações reais', 'Confiança para usar inglês'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white" style={{ fontSize: '18px', fontWeight: 500 }}>
                    <Check className="w-5 h-5 text-[#C9A24A] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-24 bg-black relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"></div>

        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              O Que Dizem Nossos Alunos
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Mariana Silva',
                role: 'Estudante',
                text: 'Em 3 dias já consegui montar frases! Nunca pensei que seria tão rápido. O método é realmente diferente de tudo que já tentei.',
                rating: 5
              },
              {
                name: 'Ricardo Santos',
                role: 'Profissional de TI',
                text: 'Foi a primeira vez que consegui falar sem travar. Agora consigo me comunicar em reuniões internacionais com confiança.',
                rating: 5
              },
              {
                name: 'Ana Paula Costa',
                role: 'Empreendedora',
                text: 'Muito mais prático que qualquer curso tradicional. Finalmente entendi que não preciso saber tudo para começar a falar.',
                rating: 5
              }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-white/5 border border-[#C9A24A]/30 p-8 rounded-sm hover:border-[#C9A24A] transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#C9A24A] text-[#C9A24A]" />
                  ))}
                </div>
                <p className="text-white/80 mb-6 italic" style={{ fontSize: '16px', lineHeight: 1.7 }}>
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#C9A24A] to-[#C9A24A]/50 rounded-full flex items-center justify-center">
                    <span className="text-black" style={{ fontSize: '18px', fontWeight: 700 }}>
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-white" style={{ fontSize: '16px', fontWeight: 600 }}>{testimonial.name}</p>
                    <p className="text-white/50" style={{ fontSize: '14px' }}>{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER SECTION */}
      <section className="px-6 py-24 bg-gradient-to-b from-black via-[#C9A24A]/5 to-black relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#C9A24A] rounded-full blur-[150px]"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-block bg-red-600 text-white px-4 py-1 rounded-full mb-6" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px' }}>
              ⚡ OFERTA POR TEMPO LIMITADO
            </div>

            <h2
              className="text-white mb-8"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              Invista em Você Hoje
            </h2>

            {/* Pricing */}
            <div className="bg-gradient-to-b from-white/10 to-white/5 border-2 border-[#C9A24A] p-12 rounded-sm mb-8">
              <div className="mb-8">
                <p className="text-white/50 line-through mb-2" style={{ fontSize: '24px' }}>De R$ 97,00</p>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-white" style={{ fontSize: '20px' }}>por apenas</span>
                  <span className="text-[#C9A24A]" style={{ fontFamily: 'Playfair Display, serif', fontSize: '72px', fontWeight: 700 }}>
                    R$ 19,90
                  </span>
                </div>
                <p className="text-[#C9A24A] mt-2" style={{ fontSize: '18px', fontWeight: 600 }}>
                  Economia de 80% (R$ 77,10)
                </p>
              </div>

              <div className="mb-8">
                <CountdownTimer />
                <p className="text-white/60 mt-4" style={{ fontSize: '14px' }}>Disponível apenas hoje</p>
              </div>

              <CTAButton primary>
                🚀 SIM! Quero acesso imediato aos ebooks
              </CTAButton>

              <div className="flex items-center justify-center gap-4 mt-8 text-white/70" style={{ fontSize: '14px' }}>
                <ShieldCheck className="w-5 h-5 text-[#C9A24A]" />
                <span>Garantia de 7 dias • Acesso imediato • Pagamento seguro</span>
              </div>
            </div>

            <p className="text-red-400" style={{ fontSize: '16px', fontWeight: 600 }}>
              ⚠️ Últimas vagas simbólicas disponíveis
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="px-6 py-24 bg-black relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"></div>

        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="text-white mb-8"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(32px, 5vw, 56px)',
                fontWeight: 700,
                lineHeight: 1.3
              }}
            >
              Você pode continuar travado...<br />
              <span className="text-[#C9A24A]">ou destravar agora</span>
            </h2>

            <p className="text-white/70 mb-10 max-w-xl mx-auto" style={{ fontSize: '18px', lineHeight: 1.7 }}>
              A escolha é sua. Continue adiando ou dê o primeiro passo para falar inglês com confiança.
            </p>

            <CTAButton primary>
              👉 Quero acesso imediato aos ebooks
            </CTAButton>

            <div className="mt-8 space-y-2 text-white/60" style={{ fontSize: '14px' }}>
              <p>✓ Acesso imediato após pagamento</p>
              <p>✓ Garantia incondicional de 7 dias</p>
              <p>✓ Suporte completo</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* BONUS SECTION */}
      <section className="px-6 py-24 bg-gradient-to-b from-black to-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-block bg-[#C9A24A] text-black px-4 py-1 rounded-full mb-6" style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1px' }}>
              🎁 BÔNUS EXCLUSIVOS
            </div>
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 56px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              Bônus Exclusivos Incluídos
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🤖',
                title: 'Prompts com IA',
                desc: 'Treine sozinho usando ChatGPT e outras IAs',
                value: 'R$ 47'
              },
              {
                icon: '🔓',
                title: 'Guia Anti-Travamento',
                desc: 'Técnicas para nunca mais travar ao falar',
                value: 'R$ 37'
              },
              {
                icon: '📋',
                title: 'Checklist Diário',
                desc: 'Acompanhe seu progresso dia a dia',
                value: 'R$ 27'
              }
            ].map((bonus, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/5 border border-[#C9A24A]/30 p-8 rounded-sm text-center"
              >
                <div style={{ fontSize: '48px' }} className="mb-4">{bonus.icon}</div>
                <div className="text-[#C9A24A] mb-3" style={{ fontSize: '14px', fontWeight: 700 }}>
                  VALOR: {bonus.value}
                </div>
                <h3 className="text-white mb-3" style={{ fontSize: '20px', fontWeight: 700 }}>{bonus.title}</h3>
                <p className="text-white/70" style={{ fontSize: '15px', lineHeight: 1.6 }}>{bonus.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <p className="text-white/80 mb-2" style={{ fontSize: '18px' }}>Valor total dos bônus:</p>
            <p className="text-[#C9A24A] line-through mb-2" style={{ fontSize: '32px', fontWeight: 700 }}>R$ 111,00</p>
            <p className="text-white" style={{ fontSize: '24px', fontWeight: 600 }}>
              Seu hoje: <span className="text-[#C9A24A]">GRÁTIS</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-24 bg-black relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A24A] to-transparent"></div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2
              className="text-white mb-6"
              style={{
                fontFamily: 'Playfair Display, serif',
                fontSize: 'clamp(36px, 5vw, 56px)',
                fontWeight: 700,
                lineHeight: 1.2
              }}
            >
              Perguntas Frequentes
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <FAQItem
              question="Funciona para iniciantes?"
              answer="Sim! O método foi criado especialmente para quem está começando ou está travado. Você não precisa ter conhecimento prévio."
            />
            <FAQItem
              question="Preciso saber inglês antes?"
              answer="Não! O método ensina desde o básico, focando nas 100 palavras mais importantes e nas estruturas essenciais para você começar a falar."
            />
            <FAQItem
              question="Em quanto tempo vejo resultado?"
              answer="A maioria dos alunos consegue formar frases simples e se comunicar em situações básicas nos primeiros 7 dias seguindo o método."
            />
            <FAQItem
              question="Como recebo os ebooks?"
              answer="Você recebe acesso imediato após a confirmação do pagamento. Os ebooks são enviados em PDF para seu email e ficam disponíveis na área de membros."
            />
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-16 bg-gradient-to-t from-[#0a0a0a] to-black border-t border-[#C9A24A]/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h3
              className="text-[#C9A24A] mb-4"
              style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', fontWeight: 700 }}
            >
              INGLÊS DESTRAVADO
            </h3>
            <p className="text-white/60" style={{ fontSize: '16px' }}>
              Transforme sua relação com o inglês em 7 dias
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12 text-center md:text-left">
            <div>
              <h4 className="text-white mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>Garantia</h4>
              <p className="text-white/60" style={{ fontSize: '14px', lineHeight: 1.7 }}>
                7 dias de garantia incondicional. Se não gostar, devolvemos 100% do seu investimento.
              </p>
            </div>
            <div>
              <h4 className="text-white mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>Contato</h4>
              <p className="text-white/60" style={{ fontSize: '14px', lineHeight: 1.7 }}>
                suporte@inglesdestravado.com<br />
                Segunda a Sexta, 9h às 18h
              </p>
            </div>
            <div>
              <h4 className="text-white mb-4" style={{ fontSize: '16px', fontWeight: 600 }}>Legal</h4>
              <p className="text-white/60" style={{ fontSize: '14px', lineHeight: 1.7 }}>
                Termos de Uso<br />
                Política de Privacidade
              </p>
            </div>
          </div>

          <div className="border-t border-[#C9A24A]/20 pt-8 text-center">
            <p className="text-white/40" style={{ fontSize: '14px' }}>
              © 2026 Inglês Destravado. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
