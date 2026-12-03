import Link from "next/link";
import Image from "next/image";

const WHATSAPP_URL = "https://wa.me/5491156902502";

export default function TerapiaFloral() {
  return (
    <main className="min-h-screen bg-[#FFFAF5]">
      <header className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFAF5] px-4 py-3 sm:px-6 lg:px-16 lg:py-2">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2 overflow-visible font-serif text-sm font-semibold tracking-wide text-[#4B4A7E] sm:text-lg lg:h-14 lg:gap-3 lg:text-xl"
        >
          <Image
            src="/images/InShot-dharma.png"
            alt="Logo DHARMA"
            width={170}
            height={90}
            className="h-12 w-auto shrink-0 object-contain sm:h-16 lg:h-[105px]"
          />
          DHARMA TERAPIAS HOLÍSTICAS
        </Link>

        <Link
          href="/#servicios"
          className="font-sans text-sm font-semibold text-[#4B4A7E] hover:underline"
        >
          Volver a servicios
        </Link>
      </header>

      <section className="relative overflow-hidden bg-[#9E9FCF] px-5 py-10 sm:px-8 sm:py-12 md:px-10 md:py-16 lg:px-16 lg:py-24">
          
        <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-2">
        <div>

          <h1 className="max-w-4xl font-serif text-3xl leading-tight text-[#2E2D55] sm:text-4xl md:text-5xl lg:text-6xl">
            Terapia floral para humanos y animales
          </h1>

          <p className="mt-6 max-w-3xl font-sans text-lg leading-relaxed text-[#2E2D55]">
            La terapia floral es una herramienta sutil y profunda que trabaja sobre las emociones, ayudando a equilibrar estados internos tanto en personas como en animales.
Las flores de Bach son 100 % naturales y no poseen principios activos, lo que las hace seguras y utilizables en cualquier situación que estemos atravesando.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-full bg-[#B8CDB0] px-7 py-3 font-sans text-sm font-semibold !text-white transition hover:bg-[#2E2D55]"
          >
            Consultar por WhatsApp
          </a>
        </div>

          <div className="mx-auto h-52 w-52 shrink-0 overflow-hidden rounded-full border-8 border-[#EBC9DD] shadow-lg sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80 lg:border-[12px]">
            <Image
              src="/images/nueva-tfloral.jpeg"
              alt="Terapia floral"
              width={900}
              height={1100}
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </div>

        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-10 sm:px-8 sm:py-12 md:px-10 md:py-16 lg:px-16 lg:py-24">
          <Image
            src="/images/rama-decorativa.png"
            alt=""
            width={300}
            height={225}
            className="pointer-events-none absolute bottom-4 right-6 hidden w-64 object-contain lg:block"
          />
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-6 font-serif text-3xl text-[#4B4A7E] md:text-4xl">
            Equilibrio emocional a través de las flores de Bach                              
          </h2>

          <div className="max-w-4xl space-y-5 font-sans text-base leading-relaxed text-[#4B4A7E]">
            <div className="rounded-3xl bg-[#EBC9DD] p-4 sm:p-6">
              <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-10">
                <p className="font-serif text-2xl">
                  Las sesiones pueden ser:
                </p>

                <ul className="list-disc space-y-2 pl-6">
                  <li><strong>Para la persona.</strong></li>
                  <li><strong>Para el animal.</strong></li>
                  <li><strong>Para ambos</strong>, acompañando el vínculo.</li>
                </ul>
              </div>

              <p className="mt-6 text-center">
                Según lo que cada proceso necesite. Porque muchas veces, <strong>lo que se mueve en uno también se refleja en el otro.</strong>
              </p>
            </div>

            <div className="flex flex-col items-center gap-8 py-6 md:flex-row">
              <Image
                src="/images/carta.jpeg"
                alt="Carta de oráculo"
                width={300}
                height={300}
                className="h-44 w-44 shrink-0 rounded-full border-8 border-[#EBC9DD] object-cover shadow-lg sm:h-52 sm:w-52 lg:h-64 lg:w-64"
              />

              <p className="flex-1">
                Cada sesión cierra con un <strong>mensaje final a modo de oráculo:</strong> una guía para integrar el proceso desde una mirada más consciente.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FFFAF5] px-5 py-8 sm:px-8 sm:py-10 md:px-10 lg:px-16 lg:py-12">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">

            <article className="flex flex-col justify-center rounded-3xl bg-[#EBC9DD]/40 p-5 sm:p-6 lg:p-8">
              <h2 className="mb-5 font-serif text-3xl text-[#4B4A7E]">
                Modalidad de atención
              </h2>

              <p className="font-sans leading-relaxed text-[#4B4A7E]">
                Online
              </p>
            </article>

            <article className="flex flex-col items-center justify-center rounded-3xl bg-[#EBC9DD]/40 p-5 sm:p-6 lg:p-8 text-center">
              <h2 className="font-serif text-3xl text-[#2E2D55]">
                ¿Querés realizar una consulta?
              </h2>

              <p className="mt-4 font-sans leading-relaxed text-[#2E2D55]">
                Escribime para conocer más sobre esta propuesta y
                coordinar un turno.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-block rounded-full bg-[#B8CDB0] px-7 py-3 font-sans text-sm font-semibold !text-white transition hover:bg-[#2E2D55]"
              >
                Reservar turno
              </a>
            </article>

          </div>
      </section>

      <footer className="flex flex-col items-center justify-center gap-2 bg-[#4B4A7E] px-5 py-2 text-center md:flex-row md:gap-6">
        <p className="mt-3 font-sans text-[10px] leading-relaxed !text-[#EBC9DD] sm:mt-4 sm:text-xs">
                © 2026 DHARMA TERAPIAS HOLISTICAS. Todos los derechos reservados.
              </p>
        
        <Link
          href="/"
          className="mt-0 inline-block font-sans text-sm text-[#FFFAF5] underline underline-offset-4"
        >
          Volver al inicio
        </Link>
      </footer>
    </main>
  );
}