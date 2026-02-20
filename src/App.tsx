import React, { useState } from 'react';
import { Star, ChevronRight, ArrowRight, X, ChevronDown, Check, Shield, Clock, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "./components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion";

import logo from 'figma:asset/52020c0a501af2e202886d2601d951fdf3071574.png';
import pressLogos from 'figma:asset/b18e94961642054321299010f9520f77bb8920b2.png';
import heroVideoThumb from 'figma:asset/1285ebb228475e053fedfecc078cb53ffc8038f5.png';

import testimonialMagdalenaHorizontal from 'figma:asset/26edca017d0b259ab49e6b9b2fb01fba3a4a5b1f.png';
import testimonialRaulHorizontal from 'figma:asset/0ba2a044bcbab16554a443a7fac72d4b2c7a312f.png';
import testimonialRobertoHorizontal from 'figma:asset/4e4b0c8392cb0766884cddd12062ccce9944ae58.png';
import testimonialLauraHorizontal from 'figma:asset/9ac1a6ccf4f8b46511a94807695c5955f8ba4cda.png';
import testimonialValentinHorizontal from 'figma:asset/a5581dba223bb0c9bac7da1e88237b4c316ea876.png';
import testimonialGabrielHorizontal from 'figma:asset/0eab3d0d9a32a51b77ee917ad85ce002873b059e.png';

import review1 from 'figma:asset/ddd8c550c75ead91d09eb5087516b669919b9e42.png';
import review2 from 'figma:asset/cb868f6104b1716a397ff3d4257da6aae88bd4b0.png';
import review3 from 'figma:asset/e1be36f1e1891a906ff8f6dab4328ad5c01e578e.png';

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img src={logo} alt="Novolabs" className="h-8 sm:h-10" />
      </div>
      <div className="flex items-center gap-2">
        <span className="text-[10px] sm:text-xs text-gray-400">250+ Alumni en Latinoamerica</span>
        <a
          href="#cta-final"
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-[rgb(255,58,32)] text-white rounded-full text-sm hover:bg-[rgb(255,70,45)] transition-all"
          style={{ fontWeight: 600, fontFamily: 'Geist, sans-serif' }}
        >
          Acceder ahora
        </a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-24 sm:pt-32 md:pt-36 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 bg-black text-white overflow-hidden">
    <div className="max-w-6xl mx-auto relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Pre-header */}
          <span className="inline-block py-1.5 sm:py-2 px-3 sm:px-4 rounded-full bg-white/5 border border-white/10 text-[10px] sm:text-xs tracking-widest uppercase text-gray-400 mb-4 sm:mb-6" style={{ fontFamily: 'Geist, sans-serif' }}>
            +250 founders en 16 paises ya validaron con este sistema
          </span>

          {/* Main header */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-4 sm:mb-6 leading-[1.1]" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
            {'CONSEGU\u00CD CLIENTES QUE PAGUEN ANTES DE ESCRIBIR UNA SOLA L\u00CDNEA DE C\u00D3DIGO.'}
          </h1>

          {/* Sub-header */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto">
            El mismo sistema que usamos en Novolabs para evitar perder hasta $15.000 en ideas que nadie queria. Ahora disponible on-demand por 84% menos.
          </p>

          {/* Pricing */}
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="text-gray-500 line-through text-lg sm:text-xl" style={{ fontFamily: 'Geist, sans-serif' }}>
                {'Programa completo de mentor\u00EDa: $2.500 USD'}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-5xl sm:text-6xl md:text-7xl text-white" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
                $390
              </span>
              <div className="text-left">
                <span className="block text-sm sm:text-base text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>ACCESO DE POR VIDA</span>
                <span className="block text-xs sm:text-sm text-gray-500">USD</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mt-2">
              {'Pago \u00FAnico. Sin suscripci\u00F3n. Sin vencimiento.'}
            </p>
          </div>

          {/* CTA Button */}
          <a
            href="#cta-final"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-[rgb(255,58,32)] text-white rounded-full text-base sm:text-lg hover:bg-[rgb(255,70,45)] transition-all shadow-lg shadow-[rgb(255,58,32)]/20 hover:shadow-[rgb(255,58,32)]/40 hover:scale-105"
            style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}
          >
            {'QUIERO EL SISTEMA COMPLETO \u2192'}
          </a>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            Acceso inmediato al finalizar el pago
          </p>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-400">
              <Shield className="w-4 h-4" />
              <span>Pago seguro</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-400">
              <Clock className="w-4 h-4" />
              <span>Acceso inmediato</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-gray-400">
              <div className="flex items-center gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-[#00b67a] fill-[#00b67a]" />
                ))}
                <Star className="w-3 h-3 text-[#00b67a] fill-[#00b67a]" />
              </div>
              <span>4.8/5 en Trustpilot</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const TrustpilotReviews = () => (
  <section className="py-10 sm:py-14 md:py-16 bg-[rgb(255,255,255)] px-4 sm:px-6 border-t border-gray-200">
    <div className="max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {[
          {
            name: "Lucas Zoppi",
            country: "AR",
            title: "Una experiencia unica",
            date: "Sep 1, 2025",
            text: "Arranque sin un norte claro y sali entendiendo por completo si mi emprendimiento va a funcionar o no. El nivel de atencion es excelente y en cada clase me he llevado cosas que no tenia en consideracion.",
          },
          {
            name: "Manuel Fondovila",
            country: "AR",
            title: "Novolabs cambio mi perspectiva sobre...",
            date: "Sep 1, 2025",
            text: "Novolabs cambio mi perspectiva sobre como deberia crear una startup, emprender y darle forma a una idea: me mostraron un camino mucho mas practico y fundamentado.",
          },
          {
            name: "Pol Lopez",
            country: "AR",
            title: "Emprender acompanado hace toda la diferencia",
            date: "Sep 3, 2025",
            text: "El acompanamiento del equipo de Novolabs fue realmente increible. No solo por su cercania, sino tambien por el nivel de conocimiento que tienen para ayudarte a impulsar tu negocio.",
          },
        ].map((review, idx) => (
          <div key={idx} className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-gray-900 text-sm" style={{ fontWeight: 600 }}>
                  {review.name} <span className="text-gray-400 font-normal">{review.country}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#00b67a] fill-[#00b67a]" />
              ))}
            </div>
            <p className="text-gray-900 text-sm mb-1" style={{ fontWeight: 600 }}>{review.title}</p>
            <p className="text-gray-500 text-xs mb-3">{review.date}</p>
            <p className="text-gray-700 text-sm leading-relaxed">{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PressMentions = () => (
  <section className="py-10 sm:py-12 bg-black px-4 sm:px-6 border-t border-white/10">
    <div className="max-w-4xl mx-auto text-center">
      <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest mb-6 sm:mb-8" style={{ fontWeight: 600, fontFamily: 'Geist, sans-serif' }}>
        {'DESDE EL 2019 AYUDANDO A EMPRENDEDORES. MENCIONES EN PRENSA:'}
      </p>
      <img src={pressLogos} alt="Clarin, iPro, Forbes, La Nacion, iProfesional" className="mx-auto max-w-md sm:max-w-lg w-full opacity-60" />
    </div>
  </section>
);

const QuizSection = () => {
  const [selected, setSelected] = useState<number[]>([]);

  const options = [
    "Tengo 3+ ideas y no se cual priorizar con criterios objetivos.",
    "No se donde encontrar a mis primeros clientes.",
    "No se como definir el precio de mi producto/servicio.",
    "No se como definir experimentos rapidos para validar mis hipotesis con clientes.",
    "No se medir la deseabilidad, viabilidad y factibilidad de mis ideas de negocio.",
  ];

  const toggleOption = (idx: number) => {
    setSelected(prev =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-neutral-950 px-4 sm:px-6 border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl text-white mb-3 sm:mb-4" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
          {'CON QU\u00C9 SITUACIONES TE SENT\u00CDS IDENTIFICADO?'}
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mb-8 sm:mb-10">
          {'Hace clic en las que te pasan a vos (se honesto)'}
        </p>

        <div className="flex flex-col gap-3 sm:gap-4 max-w-2xl mx-auto">
          {options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => toggleOption(idx)}
              className={`text-left px-5 py-4 rounded-xl border transition-all ${
                selected.includes(idx)
                  ? 'border-[rgb(255,58,32)] bg-[rgb(255,58,32)]/10 text-white'
                  : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 mt-0.5 rounded flex-shrink-0 flex items-center justify-center border ${
                  selected.includes(idx)
                    ? 'border-[rgb(255,58,32)] bg-[rgb(255,58,32)]'
                    : 'border-white/20'
                }`}>
                  {selected.includes(idx) && <Check className="w-3 h-3 text-white" />}
                </div>
                <span className="text-sm sm:text-base">{option}</span>
              </div>
            </button>
          ))}
        </div>

        {selected.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 sm:mt-10"
          >
            <p className="text-gray-300 text-base sm:text-lg mb-4" style={{ fontWeight: 600 }}>
              {'Si marcaste 2 o m\u00E1s, este sistema es para vos.'}
            </p>
            <a
              href="#cta-final"
              className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 bg-[rgb(255,58,32)] text-white rounded-full text-base hover:bg-[rgb(255,70,45)] transition-all"
              style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}
            >
              {'QUIERO EL SISTEMA COMPLETO \u2192'}
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

const VideoTestimonials = () => {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  const testimonials = [
    {
      id: 1,
      thumbnail: testimonialMagdalenaHorizontal,
      videoUrl: "https://www.youtube.com/embed/ESUN3E3aX3g",
      name: "Magdalena Biassuto",
      industry: "Salud",
      quote: "Mejore mi idea original y encontre a mi socio tech dentro del Programa..."
    },
    {
      id: 2,
      thumbnail: testimonialRaulHorizontal,
      videoUrl: "https://www.youtube.com/embed/7F4_lbbzPKM",
      name: "Raul Monge",
      industry: "Logistica",
      quote: "Consegui mis primeros 15 clientes recurrentes en menos de 4 meses..."
    },
    {
      id: 3,
      thumbnail: testimonialRobertoHorizontal,
      videoUrl: "https://www.youtube.com/embed/XOs8wzErvVw",
      name: "Roberto Jimenez",
      industry: "Legales",
      quote: "Tengo una idea mucho mas solida y los primeros clientes..."
    },
    {
      id: 4,
      thumbnail: testimonialLauraHorizontal,
      videoUrl: "https://www.youtube.com/embed/83F0dm9QVmY",
      name: "Laura Martinez",
      industry: "Energias Renovables",
      quote: "Me gusto tanto el Programa que le cuento a todos de Novolabs..."
    },
    {
      id: 5,
      thumbnail: testimonialValentinHorizontal,
      videoUrl: "https://www.youtube.com/embed/_cnUn0Q0uEs",
      name: "Valentin Llorens",
      industry: "Educacion",
      quote: "Descubri una nueva forma de emprender, me cambiaron la cabeza..."
    },
    {
      id: 6,
      thumbnail: testimonialGabrielHorizontal,
      videoUrl: "https://www.youtube.com/embed/uloRdBDJsHw",
      name: "Gabriel Vicentin",
      industry: "Deporte",
      quote: "Ojala hubiera conocido Novolabs hace muchos anos atras..."
    },
  ];

  const activeTestimonial = testimonials.find(t => t.id === playingVideo);

  return (
    <>
      <section className="py-12 sm:py-16 md:py-24 bg-neutral-950 px-4 sm:px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="relative bg-neutral-900 rounded-xl sm:rounded-2xl overflow-hidden border border-white/10 group cursor-pointer hover:border-lime-400/50 active:scale-[0.98] transition-all w-full touch-manipulation"
                onClick={() => setPlayingVideo(testimonial.id)}
              >
                <div className="absolute top-4 sm:top-5 left-4 sm:left-5 z-20 bg-black/10 backdrop-blur-sm px-3 py-2 rounded-lg border border-white/10">
                  <span className="text-[10px] sm:text-xs text-white tracking-wide" style={{ fontWeight: 400, letterSpacing: '0.05em' }}>
                    {testimonial.industry}
                  </span>
                  <div className="h-[1px] w-full bg-lime-400/40 mt-1" />
                  <p className="text-white text-xs sm:text-sm mt-2" style={{ fontWeight: 500 }}>{testimonial.name}</p>
                </div>

                <div className="aspect-[16/9] relative">
                  <img
                    src={testimonial.thumbnail}
                    alt={`Testimonio de ${testimonial.name}`}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 group-hover:bg-[#c4ff00] group-hover:border-[#c4ff00] transition-all">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 text-white group-hover:text-black fill-current ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                  <p className="text-white text-sm sm:text-base md:text-lg leading-snug" style={{ fontWeight: 600, fontStyle: 'italic' }}>{testimonial.quote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={playingVideo !== null} onOpenChange={(open) => !open && setPlayingVideo(null)}>
        <DialogContent className="!max-w-md !p-0 bg-transparent border-0 shadow-none [&>button]:hidden" aria-describedby={undefined}>
          <DialogTitle className="sr-only">Video Testimonio</DialogTitle>
          <button
            onClick={() => setPlayingVideo(null)}
            className="absolute -top-12 right-0 z-50 rounded-full p-2.5 bg-white/90 backdrop-blur-sm text-black hover:bg-white transition-all"
          >
            <X className="h-5 w-5" />
          </button>
          {activeTestimonial && (
            <div className="w-full aspect-[9/16] max-h-[80vh] bg-black rounded-lg overflow-hidden shadow-2xl">
              <iframe
                src={`${activeTestimonial.videoUrl}${activeTestimonial.videoUrl.includes('?') ? '&' : '?'}autoplay=1&fs=1&modestbranding=1&rel=0`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
                title={`Testimonio de ${activeTestimonial.name}`}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

const GuaranteeSection = () => (
  <section className="py-12 sm:py-16 md:py-20 bg-black px-4 sm:px-6 border-t border-white/5">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl text-white mb-4 sm:mb-6" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
        {'GARANT\u00CDA INCONDICIONAL DE 7 D\u00CDAS.'}
      </h2>
      <p className="text-lg sm:text-xl text-gray-300 mb-2" style={{ fontWeight: 600 }}>
        {'No te funciona o no te sirve?'}
      </p>
      <p className="text-base sm:text-lg text-gray-400 mb-6 leading-relaxed max-w-2xl mx-auto">
        {'Simplemente ped\u00ED la devoluci\u00F3n de tu dinero. Sin preguntas.'}
      </p>
      <p className="text-sm text-gray-500 mb-2">
        Aplica para pagos con tarjeta y Paypal. No aplica para pagos en efectivo.
      </p>
      <p className="text-sm text-gray-500 italic">
        (No hay letra chica, simplemente creemos en nuestro producto).
      </p>
    </div>
  </section>
);

const ForYouSection = () => (
  <section className="py-12 sm:py-16 md:py-20 bg-neutral-950 px-4 sm:px-6 border-t border-white/5">
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Es para vos si */}
        <div>
          <h3 className="text-xl sm:text-2xl text-white mb-6" style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}>
            Es para vos si:
          </h3>
          <div className="flex flex-col gap-4">
            {[
              "Queres validar sin renunciar a tu trabajo",
              "Sabes construir pero no sabes vender",
              "Sos profesional y queres emprender con metodo",
              "Queres aprender el sistema antes de invertir $2.500",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-[#c4ff00]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-[#c4ff00]" />
                </div>
                <p className="text-gray-300 text-sm sm:text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* No es para vos si */}
        <div>
          <h3 className="text-xl sm:text-2xl text-white mb-6" style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}>
            No es para vos si:
          </h3>
          <div className="flex flex-col gap-4">
            {[
              "Buscas motivacion",
              "Queres que alguien haga el trabajo por vos",
              "Necesitas seguimiento constante",
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <X className="w-3 h-3 text-red-400" />
                </div>
                <p className="text-gray-300 text-sm sm:text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const GuaranteeBadge = () => (
  <section className="py-12 sm:py-16 md:py-20 bg-black px-4 sm:px-6 border-t border-white/5">
    <div className="max-w-3xl mx-auto text-center">
      <h3 className="text-lg sm:text-xl md:text-2xl text-white mb-4" style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}>
        {'GARANT\u00CDA SIN LETRA CHICA'}
      </h3>
      <p className="text-sm sm:text-base text-gray-400 mb-8 leading-relaxed max-w-2xl mx-auto">
        {'Si despu\u00E9s de completar todos los m\u00F3dulos y entregables del curso, no obtuviste una idea clara + un nicho claro + un experimento ejecutable, te devolvemos tu inversi\u00F3n.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
        <div className="flex items-center gap-2 text-gray-300">
          <Check className="w-5 h-5 text-[#c4ff00]" />
          <span className="text-sm sm:text-base">{'Devoluci\u00F3n del 100%'}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-300">
          <Clock className="w-5 h-5 text-[#c4ff00]" />
          <span className="text-sm sm:text-base">{'Reembolso en 48hs m\u00E1ximo'}</span>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-4 italic">
        {'Riesgo: nuestro. Ejecuci\u00F3n: tuya.'}
      </p>
      <p className="text-xs text-gray-600 mt-2">
        {'6 a\u00F1os ayudando emprendedores'}
      </p>
    </div>
  </section>
);

const FinalCTA = () => (
  <section id="cta-final" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-neutral-950 border-t border-white/5">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-2xl sm:text-3xl md:text-4xl text-white mb-6 sm:mb-8" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
        {'QUER\u00C9S VALIDAR ANTES DE CONSTRUIR?'}
      </h2>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10 mb-8">
        <h3 className="text-lg sm:text-xl text-white mb-4" style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}>
          Emprender con Novolabs
        </h3>
        <p className="text-sm text-gray-400 mb-6">
          {'Acceso inmediato. Garant\u00EDa de 7 d\u00EDas.'}
        </p>

        <div className="flex flex-col gap-2 text-sm text-gray-400 mb-6">
          <div className="flex items-center justify-between max-w-xs mx-auto">
            <span className="text-left">{'Mentor\u00EDa completa:'}</span>
            <span className="text-gray-500 line-through">$2.500</span>
          </div>
          <div className="flex items-center justify-between max-w-xs mx-auto">
            <span className="text-left">Costo promedio de un MVP sin validar:</span>
            <span className="text-gray-500">$10.000+</span>
          </div>
          <div className="flex items-center justify-between max-w-xs mx-auto">
            <span className="text-left">Costo emocional de fallar:</span>
            <span className="text-gray-500">meses perdidos</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-center gap-2">
            <span className="text-5xl sm:text-6xl text-white" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
              $390
            </span>
            <div className="text-left">
              <span className="block text-sm text-gray-400 uppercase tracking-wider" style={{ fontWeight: 600 }}>ACCESO DE POR VIDA</span>
              <span className="block text-xs text-gray-500">USD</span>
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            {'$390 es m\u00E1s barato que equivocarte.'}
          </p>
        </div>

        <a
          href="https://novolabs.xyz"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-[rgb(255,58,32)] text-white rounded-full text-base sm:text-lg hover:bg-[rgb(255,70,45)] transition-all shadow-lg shadow-[rgb(255,58,32)]/20 hover:shadow-[rgb(255,58,32)]/40 hover:scale-105 mb-3"
          style={{ fontWeight: 700, fontFamily: 'Geist, sans-serif' }}
        >
          {'QUIERO VALIDAR ANTES DE CONSTRUIR \u2192'}
        </a>
        <p className="text-xs text-gray-500">Acceso inmediato al finalizar el pago</p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-4 text-xs text-gray-500">
          <span>Pago seguro</span>
          <span>{'Garant\u00EDa 7 d\u00EDas'}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-gray-400">
        <span>{'250+ personas en Latinoam\u00E9rica ya lanzaron con Novo'}</span>
      </div>
      <div className="flex items-center justify-center gap-1.5 mt-2">
        <span className="text-sm text-gray-400">4.8</span>
        <div className="flex items-center gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 text-[#00b67a] fill-[#00b67a]" />
          ))}
        </div>
        <span className="text-sm text-gray-400">Trustpilot</span>
      </div>

      <p className="text-xs text-gray-600 mt-6">
        {'Muchos founders empiezan con el on-demand. Despu\u00E9s aplican a la mentor\u00EDa con claridad total.'}
      </p>
    </div>
  </section>
);

const FAQSection = () => (
  <section className="py-12 sm:py-16 md:py-20 bg-black px-4 sm:px-6 border-t border-white/5">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl sm:text-3xl md:text-4xl text-white mb-8 sm:mb-10 text-center" style={{ fontWeight: 800, fontFamily: 'Geist, sans-serif' }}>
        PREGUNTAS FRECUENTES:
      </h2>

      <Accordion type="single" collapsible className="flex flex-col gap-3">
        {[
          {
            question: "Es mucho $390 por un curso?",
            answer: "Si te parece mucho, es porque estas pensando como empleado.\n$390 es el precio de una cena para 2 en un restaurante.\n$390 es menos del 5% de lo que gastaras en desarrollo y no validar.\n$390 es menos del 3% de lo que cuesta lanzar un MVP sin validar.",
          },
          {
            question: "En cuanto tiempo valido mi idea?",
            answer: "Depende del tiempo que le dediques, pero las ideas toman entre 1-3 semanas.",
          },
          {
            question: "Necesito tener una idea para empezar?",
            answer: "No es necesario. El curso te ayuda a encontrar una idea rentable, paso a paso.",
          },
          {
            question: "Por que el curso es tan barato?",
            answer: "Porque queremos que valides rapido y empieces a construir tu empresa lo antes posible.\n(Este es el primer paso para que te conviertas en cliente de nuestra mentoria de US$2.500+).",
          },
          {
            question: "En que se diferencia de un curso de Domestika / Coursera / Udemy?",
            answer: "En que no ensenamos humo. Este programa es puro pragmatismo. Vas a salir a la calle a entrevistar gente.",
          },
          {
            question: "Hay devoluciones?",
            answer: "Si, tenes 7 dias para pedir la devolucion (ver garantia arriba).",
          },
          {
            question: "Cuanto tiempo necesito dedicarle por dia?",
            answer: "El curso es flexible y on-demand, podes dedicarle el tiempo que quieras.",
          },
          {
            question: "El curso es en vivo?",
            answer: "No, es on-demand. Podes hacerlo a tu ritmo.",
          },
          {
            question: "Funciona para cualquier tipo de negocio?",
            answer: "Si, el sistema de validacion funciona para cualquier tipo de negocio.",
          },
          {
            question: "Puedo pagar desde LATAM?",
            answer: "Si, aceptamos pagos desde cualquier pais de Latinoamerica.",
          },
          {
            question: "Por que cuesta $390 y no $2.500 como la mentoria?",
            answer: "Porque la mentoria incluye acompanamiento personalizado, sesiones en vivo y seguimiento constante. El on-demand es el contenido del sistema.",
          },
          {
            question: "Que incluye exactamente la mentoria de $2.500 que esto no tiene?",
            answer: "Sesiones en vivo, mentoria 1 a 1, acceso a la comunidad premium, y seguimiento de tu proyecto por 3 meses.",
          },
          {
            question: "Que pasa si mi experimento 'falla'?",
            answer: "Un experimento que falla no es un fracaso, es informacion valiosa. El sistema te ensena a iterar rapido.",
          },
          {
            question: "Necesito conocimientos tecnicos?",
            answer: "No, el programa esta disenado para que cualquier persona pueda validar su idea sin escribir codigo.",
          },
          {
            question: "Hay soporte o comunidad?",
            answer: "Si, tenes acceso a nuestra comunidad de founders.",
          },
          {
            question: "Que pasa despues del curso?",
            answer: "Podes aplicar a la mentoria completa con claridad total sobre tu idea y mercado.",
          },
          {
            question: "Es realmente una garantia sin letra chica?",
            answer: "Si, si completaste todos los modulos y entregables y no obtuviste resultados, te devolvemos tu inversion.",
          },
        ].map((faq, idx) => (
          <AccordionItem key={idx} value={`faq-${idx}`} className="border border-white/10 rounded-xl px-5 data-[state=open]:border-white/20 transition-colors">
            <AccordionTrigger className="text-white text-sm sm:text-base text-left py-4 hover:no-underline [&[data-state=open]>svg]:rotate-180" style={{ fontWeight: 600 }}>
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-400 text-sm leading-relaxed pb-4 whitespace-pre-line">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="text-center mt-8 sm:mt-10">
        <p className="text-gray-400 text-sm sm:text-base mb-3">{'Tenes otra pregunta?'}</p>
        <a
          href="https://wa.me/5491161234567"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] rounded-full text-sm hover:bg-[#25D366]/20 transition-all"
          style={{ fontWeight: 600 }}
        >
          Hablemos por WhatsApp!
        </a>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-8 sm:py-10 md:py-12 bg-black border-t border-white/10 px-4 sm:px-6">
    <div className="max-w-6xl mx-auto flex flex-col items-center gap-4 sm:gap-6">
      <img src={logo} alt="Novolabs" className="h-7 sm:h-8" />
      <p className="text-gray-500 text-xs uppercase tracking-wider" style={{ fontWeight: 500 }}>STARTUP SCHOOL</p>
      <div className="flex items-center gap-4 text-gray-500 text-xs sm:text-sm">
        <a href="#" className="hover:text-gray-300 transition-colors">{'T\u00E9rminos'}</a>
        <a href="#" className="hover:text-gray-300 transition-colors">Privacidad</a>
        <a href="#" className="hover:text-gray-300 transition-colors">Soporte</a>
      </div>
      <div className="text-gray-600 text-xs">
        2025 Novolabs. Todos los derechos reservados.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-lime-400 selection:text-black overflow-x-hidden">
      <style>
        {`
          @import url('https://api.fontshare.com/v2/css?f[]=satoshi@1,2&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700;800;900&display=swap');

          .font-heading {
            font-family: 'Geist', sans-serif;
          }

          body {
            font-family: 'Satoshi', -apple-system, BlinkMacSystemFont, sans-serif;
            font-variation-settings: 'wght' 400;
          }

          h1, h2, h3, h4, h5, h6 {
            font-family: 'Geist', sans-serif;
          }

          p, span, a, div {
            font-family: 'Satoshi', sans-serif;
          }
        `}
      </style>

      <Navbar />
      <Hero />
      <TrustpilotReviews />
      <PressMentions />
      <QuizSection />
      <GuaranteeSection />
      <VideoTestimonials />
      <ForYouSection />
      <GuaranteeBadge />
      <FinalCTA />
      <FAQSection />
      <Footer />
    </div>
  );
}
