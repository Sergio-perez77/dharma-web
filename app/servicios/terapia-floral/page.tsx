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
          <p className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-[#2E2D55]">
            Acompañamiento integral
          </p>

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

          <div className="relative mx-auto aspect-square w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[350px]">

            {Array.from({ length: 8 }, (_, i) => (
            <div
            key={i}
            className="absolute left-1/2 top-1/2 h-[40%] w-[28%] rounded-full bg-[#EBC9DD]"
            style={{
              transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateY(-100%)`,
            }}
          />
        ))}

          <div className="absolute left-1/2 top-1/2 z-10 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-4 border-[#EBC9DD]">
            <Image
              src="/images/terapia-floral.jpg"
              alt="Terapia floral"
              fill
              className="object-cover object-[50%_25%]"
            />
          </div>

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
                src="/images/oraculo.png"
                alt="Oráculo"
                width={300}
                height={300}
                className="h-auto w-full max-w-[280px] object-contain"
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
        <p className="font-serif text-lg font-semibold tracking-widest text-[#FFFAF5]">
          DHARMA TERAPIAS HOLISTICAS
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