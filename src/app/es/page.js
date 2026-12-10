import Link from "next/link";
import { ArrowRight, Camera, ClipboardCheck, FileText, Wallet } from "lucide-react";
import Container from "@/components/Container";
import { btnPrimary, btnSecondary, card, Eyebrow } from "@/components/ui";

export const metadata = {
  title: "Revise su casa etapa por etapa, antes de que se cierren las paredes",
  description:
    "Guía para propietarios en EE. UU. que construyen, remodelan o amplían su casa: qué revisar en cada etapa, qué preguntar al constructor y cuándo retener un pago. Respuestas de IA en español.",
  alternates: { canonical: "/es", languages: { en: "/", es: "/es" } },
};

const POINTS = [
  { icon: ClipboardCheck, title: "Qué revisar en cada etapa", text: "Cimentación, estructura, techo, instalaciones, aislamiento, paneles de yeso y acabados: lo que debe ver antes de que quede cubierto." },
  { icon: Camera, title: "Fotos revisadas por IA, en español", text: "Suba una foto de la obra y reciba una segunda opinión sobre lo que se ve y qué preguntar al constructor." },
  { icon: FileText, title: "Contrato y presupuestos", text: "La IA lee su contrato y compara presupuestos de constructores, y le explica en español lo que falta o conviene negociar." },
  { icon: Wallet, title: "Pagos y renuncias de gravamen", text: "Relacione cada pago con el trabajo terminado y pida la renuncia de gravamen (lien waiver) correcta antes y después de pagar." },
];

export default function SpanishPage() {
  return (
    <div lang="es">
      <section className="border-b border-line bg-ink-soft">
        <Container className="py-14 sm:py-20">
          <Eyebrow>En español</Eyebrow>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.03em] text-cream sm:text-5xl">
            Revise que su casa se construya bien, antes de que se cierren las paredes.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-cream-dim">
            Una guía para propietarios en Estados Unidos que construyen una casa nueva, remodelan o hacen una ampliación. No es necesario saber de construcción.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/signup" className={btnPrimary}>Empezar gratis <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            <Link href="/pricing" className={btnSecondary}>Precios</Link>
          </div>
        </Container>
      </section>
      <Container className="py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <div key={title} className={`${card} p-6`}>
              <Icon className="h-6 w-6 text-gold" aria-hidden />
              <h2 className="mt-4 font-display text-xl font-bold text-cream">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-cream-dim">{text}</p>
            </div>
          ))}
        </div>
        <section className={`${card} mt-10 p-6 sm:p-8`}>
          <h2 className="font-display text-2xl font-bold text-cream">Cómo usarlo en español</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-[0.95rem] leading-7 text-cream">
            <li>Cree una cuenta gratis. La etapa de estructura (Framing) es gratis.</li>
            <li>En <strong>Account</strong>, elija <strong>Español</strong> en «AI answers in». Desde ese momento, el asistente y las revisiones de fotos, contratos y presupuestos le responden en español.</li>
            <li>También puede escribirle al asistente en español en cualquier momento y le contestará en español.</li>
          </ol>
          <p className="mt-4 text-sm leading-6 text-cream-dim">
            Por ahora, las listas de revisión y el resto del sitio están en inglés. Estamos trabajando en la traducción completa.
          </p>
        </section>
        <section className="mt-10 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-cream">Precio</h2>
          <p className="mt-3 text-[0.95rem] leading-7 text-cream">
            Una etapa: 39 USD por 3 meses. Todas las etapas: 199 USD por 18 meses. Pago único, sin renovación automática, con garantía de devolución de 7 días según las condiciones de nuestra política de reembolsos.
          </p>
          <p className="mt-6 text-xs leading-5 text-cream-dim">
            Información general, no asesoramiento profesional. No somos su contratista, inspector, ingeniero ni abogado, y no inspeccionamos su obra. Usted toma las decisiones sobre su proyecto:
            confirme lo importante con profesionales con licencia y con el departamento de construcción de su localidad. Los Términos de servicio y la Política de privacidad, en inglés, son los que rigen.
          </p>
        </section>
      </Container>
    </div>
  );
}
