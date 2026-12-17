import React from 'react';
import { ArrowLeft, Shield, FileText, Award, Mail } from 'lucide-react';

export type LegalDocType = 'privacidad' | 'terminos' | 'garantias';

interface LegalDocumentViewProps {
  docType: LegalDocType;
  onBack: () => void;
  onSelectDoc: (doc: LegalDocType) => void;
}

export const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({
  docType,
  onBack,
  onSelectDoc,
}) => {
  const tabs: { id: LegalDocType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'privacidad', label: 'Política de Privacidad', icon: Shield },
    { id: 'terminos', label: 'Términos y Condiciones', icon: FileText },
    { id: 'garantias', label: 'Política de Garantías', icon: Award },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#1E40AF] hover:text-[#1E3A8A] transition-colors cursor-pointer self-start"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a la página principal</span>
          </button>

          {/* Quick switcher across legal docs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = docType === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectDoc(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#1E40AF] text-white shadow-xs'
                      : 'text-[#334155] hover:text-[#0F172A] hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Document Card */}
        <article className="rounded-3xl bg-white border border-slate-200 shadow-sm p-7 sm:p-10 lg:p-12 text-[#334155]">
          {docType === 'privacidad' && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-200">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E40AF] mb-2">
                  DOCUMENTACIÓN LEGAL · SINERGIA DIGITAL
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-2">
                  Política de Privacidad
                </h1>
                <p className="text-xs font-mono text-slate-500">
                  <strong>Última actualización:</strong> Noviembre de 2026
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed">
                En <strong className="text-[#0F172A]">Sinergia Digital</strong> respetamos tu privacidad y protegemos tus datos personales conforme a los estándares internacionales de protección de datos y la Ley N.º 25.326 de Protección de Datos Personales de Argentina.
              </p>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  1. Información que Recopilamos
                </h2>
                <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base leading-relaxed">
                  <li>
                    <strong className="text-[#0F172A]">Datos de contacto y facturación:</strong> Al suscribirte o realizar una compra, recopilamos tu nombre y dirección de correo electrónico para entregarte el acceso al producto y enviarte comunicaciones relacionadas con tu pedido. Los datos financieros (tarjetas de crédito/débito) son procesados de forma encriptada directamente por nuestras pasarelas de pago certificadas (como DodoPayments / Mercado Pago); nosotros nunca almacenamos datos de tus tarjetas.
                  </li>
                  <li>
                    <strong className="text-[#0F172A]">Datos de navegación y seguimiento:</strong> Utilizamos cookies y herramientas de medición como el <strong className="text-[#0F172A]">Meta Pixel</strong> para analizar el tráfico del sitio, medir la efectividad de nuestros anuncios y ofrecerte publicidad relevante en plataformas de Meta.
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  2. Uso de la Información
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Utilizamos tus datos exclusivamente para:
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base leading-relaxed">
                  <li>Procesar y entregar el acceso inmediato a «El Atajo de Meta Ads».</li>
                  <li>Brindar soporte al cliente y actualizaciones del material adquirido.</li>
                  <li>Optimizar nuestras campañas publicitarias y mejorar la experiencia de usuario en nuestras páginas.</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  3. Compartición de Datos con Terceros
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  No vendemos, alquilamos ni cedemos tus datos personales a terceros. Únicamente compartimos información técnica indispensable con proveedores de infraestructura tecnológica (plataformas de alojamiento web, procesamiento de pagos y correo electrónico) bajo estrictos acuerdos de confidencialidad.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  4. Tus Derechos
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Puedes solicitar el acceso, rectificación o eliminación de tus datos personales de nuestra base de contactos en cualquier momento enviando un correo a{' '}
                  <a
                    href="mailto:hola@sinergiadigital.agency"
                    className="font-bold text-[#1E40AF] hover:underline inline-flex items-center gap-1"
                  >
                    hola@sinergiadigital.agency
                  </a>
                  , o darte de baja mediante el enlace incluido al pie de nuestros correos electrónicos.
                </p>
              </div>
            </div>
          )}

          {docType === 'terminos' && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-200">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E40AF] mb-2">
                  DOCUMENTACIÓN LEGAL · SINERGIA DIGITAL
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-2">
                  Términos y Condiciones de Uso
                </h1>
                <p className="text-xs font-mono text-slate-500">
                  <strong>Última actualización:</strong> Noviembre de 2026
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed">
                Bienvenido a <strong className="text-[#0F172A]">Sinergia Digital</strong> (<span className="font-mono text-xs bg-[#F1F5F9] px-1.5 py-0.5 rounded text-[#1E40AF]">sinergiadigital.agency</span>). Al acceder a este sitio web y adquirir el producto digital <strong className="text-[#0F172A]">«El Atajo de Meta Ads»</strong>, aceptas quedar vinculado por los siguientes Términos y Condiciones de Uso.
              </p>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  1. Objeto y Naturaleza del Producto
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  «El Atajo de Meta Ads» es un entrenamiento digital práctico de carácter educativo e informativo (compuesto por módulos en video, guías descargables en PDF y herramientas de configuración) diseñado para enseñar metodologías de creación y optimización de campañas publicitarias en plataformas de Meta.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  2. Propiedad Intelectual
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Todo el contenido incluido en el entrenamiento (videos, documentos PDF, diagramas, textos y marcas) es propiedad intelectual exclusiva de Sinergia Digital. La compra otorga una licencia de uso personal, intransferible y no exclusiva. Queda estrictamente prohibida su reproducción, distribución, reventa o divulgación pública total o parcial sin autorización expresa por escrito.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  3. Descargo de Responsabilidad sobre Resultados (Disclaimer Meta)
                </h2>
                <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base leading-relaxed">
                  <li>
                    <strong className="text-[#0F172A]">Independencia de Meta:</strong> Este sitio web y los productos aquí ofrecidos no forman parte ni están respaldados, patrocinados o administrados por Meta Platforms, Inc. (Facebook / Instagram).
                  </li>
                  <li>
                    <strong className="text-[#0F172A]">Resultados:</strong> Los casos de estudio y métricas exhibidos en nuestras páginas representan resultados reales obtenidos por nuestra agencia o clientes específicos, pero no constituyen una garantía de ingresos o retorno de inversión (ROAS) idéntico para todos los usuarios. El rendimiento de las campañas publicitarias depende de múltiples factores externos (producto, oferta, presupuesto, mercado y ejecución individual).
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  4. Acceso y Entrega
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  El acceso al material digital es inmediato tras la confirmación del pago por parte de la pasarela procesadora. El usuario recibirá las credenciales o enlaces de acceso en el correo electrónico registrado al momento de la compra. El acceso se mantiene activo de por vida mientras la plataforma de alojamiento esté operativa, garantizando además la descarga directa de los materiales complementarios en PDF y/o video.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  5. Jurisdicción y Contacto
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Para cualquier consulta técnica o administrativa, puedes contactarnos a través de{' '}
                  <a
                    href="mailto:hola@sinergiadigital.agency"
                    className="font-bold text-[#1E40AF] hover:underline"
                  >
                    hola@sinergiadigital.agency
                  </a>
                  . Estos términos se rigen por las leyes vigentes en la República Argentina.
                </p>
              </div>
            </div>
          )}

          {docType === 'garantias' && (
            <div className="space-y-6">
              <div className="pb-6 border-b border-slate-200">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1E40AF] mb-2">
                  DOCUMENTACIÓN LEGAL · SINERGIA DIGITAL
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight mb-2">
                  Política de Garantías y Acompañamiento
                </h1>
                <p className="text-xs font-mono text-slate-500">
                  <strong>Última actualización:</strong> Noviembre de 2026
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed">
                En <strong className="text-[#0F172A]">Sinergia Digital</strong> estamos tan seguros de la efectividad práctica de <strong className="text-[#0F172A]">«El Atajo de Meta Ads»</strong> que respaldamos tu compra con una <strong className="text-[#0F172A]">Garantía Real de Implementación de 7 Días</strong>, diseñada para asegurarnos de que logres dejar tus campañas activas y funcionando correctamente.
              </p>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  1. Alcance de la Garantía de Implementación (7 Días)
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Debido a la naturaleza digital, descargable y de consumo inmediato del entrenamiento (45 minutos en video y 4 guías tácticas en PDF), no realizamos devoluciones monetarias por simple cambio de opinión una vez descargado el material. En su lugar, ofrecemos una <strong className="text-[#0F172A]">garantía activa de resultados técnicos y acompañamiento</strong> durante los <strong className="text-[#0F172A]">7 días calendario</strong> posteriores a tu compra.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  2. ¿En qué consiste la Garantía de Acompañamiento?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Si dentro de los primeros 7 días aplicas el método, montas y corres tus campañas de prueba siguiendo las indicaciones del entrenamiento, pero tienes dudas técnicas o no logras que funcionen correctamente, <strong className="text-[#0F172A]">agendamos una llamada de auditoría 1 a 1 de 20 minutos conmigo por videollamada</strong>. En esa sesión revisaremos juntos tus activos en el Administrador de Anuncios, detectaremos cualquier error de montaje y dejaremos tu campaña rodando de forma óptima.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  3. Requisitos para Activar la Sesión de Auditoría 1 a 1
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Para hacer válida esta garantía y agendar tu sesión de revisión personalizada, deberás cumplir con dos condiciones simples:
                </p>
                <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-base leading-relaxed">
                  <li>
                    Haber completado los módulos del entrenamiento y configurado tus activos siguiendo el paso a paso.
                  </li>
                  <li>
                    Demostrar (mediante captura de pantalla de tu Administrador de Anuncios) que montaste la estructura recomendada y <strong className="text-[#0F172A]">dejaste rodar tus campañas de prueba durante al menos 4 días consecutivos</strong> con el presupuesto mínimo sugerido.
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-[#0F172A]">
                  4. Cómo Solicitar tu Auditoría
                </h2>
                <p className="text-sm sm:text-base leading-relaxed">
                  Envíanos un correo a{' '}
                  <a
                    href="mailto:hola@sinergiadigital.agency"
                    className="font-bold text-[#1E40AF] hover:underline"
                  >
                    hola@sinergiadigital.agency
                  </a>{' '}
                  dentro de los 7 días calendario posteriores a tu compra con el asunto <em>«Garantía de Acompañamiento - El Atajo de Meta Ads»</em>, adjuntando tu comprobante de compra y la captura de tus campañas rodando por 4 días. Te responderemos en menos de 24 horas hábiles con el enlace de agenda para nuestra videollamada de 20 minutos.
                </p>
              </div>
            </div>
          )}

          {/* Footer Contact Bar inside Document */}
          <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <a
              href="mailto:hola@sinergiadigital.agency"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E40AF] hover:underline"
            >
              <Mail className="w-4 h-4 text-[#06B6D4]" />
              <span>Contacto oficial: hola@sinergiadigital.agency</span>
            </a>

            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              Volver a El Atajo de Meta Ads
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
