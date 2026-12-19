import React from 'react';

interface TextTestimonial {
  id: string;
  name: string;
  business: string;
  strongQuote: string;
  fullStory: string;
  resultNote: string;
}

export const ReviewsSection: React.FC = () => {
  const testimonials: TextTestimonial[] = [
    {
      id: 'lautaro',
      name: 'Lautaro',
      business: 'Vende mates, termos y accesorios online',
      strongQuote:
        '«Con lo básico que sabía no me alcanzaba para levantar los números. Ana comenzó a trabajar en mi cuenta y se notó el cambio.»',
      fullStory:
        'Lautaro venía moviendo cosas sin un criterio firme, y me contrató hace 1 año para destrabar su tienda. Apliqué los planos sobre los errores que venía cometiendo y las campañas ganaron ritmo y mejores ventas; hoy están bien posicionados a nivel nacional.',
      resultNote: '1 año trabajando juntos · Posicionamiento a nivel nacional',
    },
    {
      id: 'juan',
      name: 'Juan',
      business: 'Venta de Motos en local y WhatsApp',
      strongQuote:
        '«Con lo que sabíamos hacer no alcanzaba para aprovechar bien los mensajes. Ana nos ayuda con la pauta publicitaria y se nota la diferencia.»',
      fullStory:
        'Juan tenía nociones básicas de pauta para su concesionario, pero se le escapaban ajustes clave que hacían perder ventas en el camino. Me sumé hace 3 años para ordenar la cuenta, apliqué los planos donde hacía falta y lo ayudé con los cierres por mensaje; hoy el negocio maneja muy buenas ventas.',
      resultNote: '3 años trabajando juntos · Cierres sostenidos por mensaje',
    },
    {
      id: 'david',
      name: 'David',
      business: 'Repuestos maquinaria agrícola · Turnos revisión técnica',
      strongQuote:
        '«Yo hacía lo que podía, lo básico con las redes, pero me faltaba orden. Ana aplicó sus conocimientos y comenzamos a trabajar más y mejor.»',
      fullStory:
        'David no sabe usar el administrador de anuncios. Me sumé hace 4 años para comenzar a pautar, apliqué los planos desde un principio y hoy se nota mucho el crecimiento de la empresa.',
      resultNote: '4 años trabajando juntos · Crecimiento sostenido de la empresa',
    },
  ];

  const whatsappShots = [
    {
      src: '/assets/aistudio/testimonios_1_239093c8.webp',
      alt: 'Captura de WhatsApp de cliente confirmando reactivación de campañas con mejor costo por resultado y muchas consultas',
      planTag: 'Plano 3 aplicado',
      caption: 'Mejor costo por resultado y más consultas',
    },
    {
      src: '/assets/aistudio/testimonios_2_981aa03c.webp',
      alt: 'Captura de WhatsApp de Lau mostrando 3 ventas rápidas, ROAS de 8,78 y 14 conversaciones con mensajes',
      planTag: 'Plano 1 y 2 aplicado',
      caption: '3 ventas rápidas con carrusel · ROAS 8,78x',
    },
  ];

  return (
    <section id="resenas" className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="text-sm font-mono font-semibold text-[#1E40AF] mb-2">
            Reseñas completas
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight text-balance mb-3">
            Casos y capturas reales aplicando los 3 planos con mis clientes
          </h2>
          <p className="text-base text-[#334155] leading-relaxed">
            Historias de negocios que acompaño hace años y capturas reales de WhatsApp ordenando campañas sin perder semanas en teoría.
          </p>
        </div>

        {/* Testimonios en texto */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 space-y-4">
                <div className="pb-3 border-b border-slate-200">
                  <h3 className="text-lg font-extrabold text-[#0F172A]">
                    {item.name}
                  </h3>
                  <p className="text-sm font-medium text-[#1E40AF]">
                    {item.business}
                  </p>
                </div>

                <p className="text-base text-[#0F172A] font-semibold leading-relaxed">
                  {item.strongQuote}
                </p>

                <p className="text-base text-[#334155] leading-relaxed">
                  {item.fullStory}
                </p>
              </div>

              <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-200 text-sm font-medium text-[#1E40AF]">
                {item.resultNote}
              </div>
            </div>
          ))}
        </div>

        {/* Capturas reales de WhatsApp */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto items-start">
          {whatsappShots.map((shot, idx) => (
            <figure
              key={idx}
              className="rounded-2xl bg-[#0B141A] border border-slate-800 overflow-hidden shadow-sm flex flex-col"
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
              <figcaption className="px-4 py-3 bg-[#111B21] border-t border-slate-800 text-sm flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#38BDF8]">{shot.planTag}</span>
                <span className="text-slate-300">{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
