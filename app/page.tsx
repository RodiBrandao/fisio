"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";

export default function Page() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-white via-gray-50 to-[#F0FDFF] overflow-x-hidden">
      {/* Background decorative elements */}
      <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-[#0BC0DF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-[#0BC0DF]/3 rounded-full blur-3xl pointer-events-none" />

      {/* Navbar */}
      <motion.nav
        style={{ opacity }}
        className="fixed top-0 left-0 w-full z-50 py-5 px-6 md:px-12 bg-white/70 backdrop-blur-md shadow-sm border-b border-gray-100"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0BC0DF] to-[#089AB3] shadow-md" />
            <span className="text-xl font-light tracking-tight text-gray-800">
              Dra. <span className="font-medium text-[#0BC0DF]">Daniele Brandão</span>
            </span>
          </motion.div>
          <div className="hidden md:flex gap-8 text-gray-600 font-light">
            {["Início", "Sobre", "Benefícios", "Galeria"].map((item, i) => (
              <motion.button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ color: "#0BC0DF" }}
                className="cursor-pointer transition-colors text-sm tracking-wide"
              >
                {item}
              </motion.button>
            ))}
          </div>
          <motion.a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0BC0DF] text-white text-sm font-medium shadow-lg hover:shadow-xl transition-all"
          >
            <span>📞</span>
            Agende sua avaliação
          </motion.a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="início" ref={heroRef} className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="inline-block px-4 py-1.5 rounded-full bg-[#0BC0DF]/10 border border-[#0BC0DF]/20 text-[#0BC0DF] text-xs font-medium tracking-wide mb-6"
              >
                Fisioterapia Especializada
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-gray-800 leading-[1.1] mb-4"
              >
                Daniele Brandão
                <span className="block text-[#0BC0DF] font-medium mt-2">Fisioterapeuta</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-gray-500 text-lg font-light leading-relaxed mb-8 max-w-md"
              >
                Especialista em reabilitação e tratamento da dor. 
                Atendimento personalizado focado na causa, não apenas nos sintomas.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="flex gap-4"
              >
                <motion.a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex items-center gap-3 px-8 py-4 bg-[#0BC0DF] text-white rounded-2xl font-medium shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <span className="text-xl">💬</span>
                  Agende sua avaliação
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Images Gallery */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -5 }}
                  className="relative rounded-2xl overflow-hidden shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
                    alt="Fisioterapeuta profissional"
                    className="w-full h-[280px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </motion.div>
                <div className="space-y-4">
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="relative rounded-2xl overflow-hidden shadow-xl"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop"
                      alt="Atendimento clínico"
                      className="w-full h-[180px] object-cover"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="relative rounded-2xl overflow-hidden shadow-xl"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1576678927484-ccf9572d796f?q=80&w=1974&auto=format&fit=crop"
                      alt="Reabilitação"
                      className="w-full h-[180px] object-cover"
                    />
                  </motion.div>
                </div>
              </div>
              {/* Glass card overlay */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-white/50 hidden lg:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0BC0DF]/10 flex items-center justify-center">
                    <span className="text-[#0BC0DF] text-xl">⭐</span>
                  </div>
                  <div>
                    <p className="text-gray-800 text-sm font-medium">+500 pacientes</p>
                    <p className="text-gray-500 text-xs">tratados com sucesso</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Informações Profissionais */}
      <section id="sobre" className="relative py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-3">Formação & Experiência</h2>
            <p className="text-gray-400 font-light tracking-wide">Excelência em Fisioterapia</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Professional Info */}
            <div className="space-y-6">
              {[
                { year: "2018", title: "Formada em Fisioterapia", desc: "Universidade Federal de São Paulo" },
                { year: "2020", title: "Formação complementar", desc: "Educação Física e Biomecânica" },
                { year: "2021", title: "Especialização", desc: "Tratamento da Dor e Inflamação" },
                { year: "2022", title: "Experiência Internacional", desc: "Fisioterapia em Portugal" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative pl-6 border-l-2 border-[#0BC0DF]/20 hover:border-[#0BC0DF] transition-colors"
                >
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#0BC0DF]/20 group-hover:bg-[#0BC0DF] transition-all" />
                  <span className="text-sm font-medium text-[#0BC0DF]">{item.year}</span>
                  <h3 className="text-lg font-medium text-gray-800 mt-1">{item.title}</h3>
                  <p className="text-gray-500 font-light mt-1">{item.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-gray-100"
            >
              <h3 className="text-2xl font-light text-gray-800 mb-6">Meu Compromisso</h3>
              <div className="space-y-4">
                {[
                  "Atendimento personalizado com foco em resultado",
                  "Tratamento focado na causa da dor, não apenas no sintoma",
                  "Abordagem humanizada e acolhedora",
                  "Técnicas baseadas em evidências científicas",
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#0BC0DF]/10 flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 rounded-full bg-[#0BC0DF]" />
                    </div>
                    <p className="text-gray-600 font-light">{item}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section id="benefícios" className="relative py-24 px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-3">Benefícios do Tratamento</h2>
            <p className="text-gray-400 font-light">Resultados reais para sua qualidade de vida</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "🎯", title: "Tratamento Personalizado", desc: "Protocolos exclusivos para cada paciente" },
              { icon: "🦿", title: "Melhora da Mobilidade", desc: "Recupere seus movimentos com segurança" },
              { icon: "💪", title: "Redução de Dores", desc: "Alívio eficaz e duradouro" },
              { icon: "🔄", title: "Reabilitação Funcional", desc: "Volte às suas atividades diárias" },
              { icon: "❤️", title: "Qualidade de Vida", desc: "Bem-estar em todas as áreas" },
              { icon: "📊", title: "Acompanhamento Contínuo", desc: "Evolução monitorada constantemente" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0BC0DF]/10 to-[#0BC0DF]/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span className="text-3xl">{item.icon}</span>
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500 font-light text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="galeria" className="relative py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-light text-gray-800 mb-3">Galeria</h2>
            <p className="text-gray-400 font-light">Espaço clínico e atendimento de excelência</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2053&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1576678927484-ccf9572d796f?q=80&w=1974&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1584515933487-779824d29309?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1598257006626-48a0dac070c2?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
            ].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              >
                <img
                  src={img}
                  alt={`Galeria ${idx + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white text-sm font-light">Atendimento premium</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0BC0DF] to-[#089AB3] shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
            
            <div className="relative p-12 md:p-16 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-5xl mb-4 block">🌸</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-white mb-4">
                  Comece sua jornada para uma vida sem dores
                </h2>
                <p className="text-white/80 text-lg font-light mb-8 max-w-lg mx-auto">
                  Agende sua avaliação e descubra um tratamento personalizado para você
                </p>
                <motion.a
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#0BC0DF] rounded-2xl font-medium shadow-lg hover:shadow-2xl transition-all"
                >
                  <span className="text-xl">💬</span>
                  Agende sua avaliação agora
                  <span>→</span>
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 md:px-12 border-t border-gray-100 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0BC0DF] to-[#089AB3]" />
                <span className="text-lg font-light text-gray-800">
                  Dra. <span className="font-medium text-[#0BC0DF]">Daniele Brandão</span>
                </span>
              </div>
              <p className="text-gray-500 text-sm font-light">
                Fisioterapeuta especializada em reabilitação e tratamento da dor
              </p>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Contato</h4>
              <div className="space-y-2 text-sm text-gray-500">
                <p>📞 (11) 99999-9999</p>
                <p>✉️ contato@dranasilva.com</p>
                <p>📍 Rua Augusta, 123 - São Paulo, SP</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Redes Sociais</h4>
              <div className="space-y-2">
                <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-[#0BC0DF] transition-colors text-sm">
                  <span>📷</span> Instagram
                </a>
                <a href="#" className="flex items-center gap-2 text-gray-500 hover:text-[#0BC0DF] transition-colors text-sm">
                  <span>💬</span> WhatsApp
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-800 mb-3">Registro</h4>
              <p className="text-sm text-gray-500">CREFITO: 123456-F</p>
              <p className="text-xs text-gray-400 mt-2">Especialista registrada</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100 text-center text-gray-400 text-sm font-light">
            <p>© 2024 Dra. A - Todos os direitos reservados</p>
            <p className="mt-1">Fisioterapeuta especializada em reabilitação e tratamento da dor</p>
          </div>
        </div>
      </footer>
    </div>
  );
}