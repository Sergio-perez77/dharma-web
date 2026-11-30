import Image from "next/image";
import Link from "next/link";
import Testimonials from "./components/Testimonials";

const WHATSAPP_URL = "https://wa.me/5491156902502";

export default function Home() {
  return (
    <main>
      <header className="flex flex-col items-center gap-0 bg-[#FFFAF5] px-5 py-2 sm:px-6 md:flex-row md:justify-between md:gap-2 md:px-16">
        <a href="#inicio" className="flex h-14 items-center gap-3 overflow-visible">
          <Image
            src="/images/InShot-dharma.png"
            alt="Logo DHARMA"
            width={170}
            height={90}
            priority
            className="h-[105px] w-auto object-contain"
          />
          <span className="font-serif text-lg font-semibold leading-tight tracking-wide text-[#4B4A7E] sm:text-xl md:text-2xl">
            DHARMA TERAPIAS HOLÍSTICAS
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center font-sans text-xs font-semibold text-[#4B4A7E] sm:text-sm md:justify-end">
          <a href="#quien-soy">Quién soy</a>
          <a href="#servicios">Servicios</a>
          <a href="#testimonios">Testimonios</a>
          <a href="#contacto">Contacto y turnos</a>
        </nav>
      </header>

      <section
        id="inicio"
        className="flex min-h-[calc(100svh-47px)] items-center bg-[#9E9FCF] px-5 py-5 sm:px-6 sm:py-6 md:min-h-[calc(100svh-47px)] md:px-16 md:py-6">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
            <div className="max-w-3xl">
              <h1 className="mb-4 font-serif text-3xl leading-tight text-[#2E2D55] sm:text-4xl md:text-5xl lg:text-6xl">
                Bienestar integral para vos y tu compañero animal
              </h1>

              <p className="mb-6 max-w-2xl font-sans text-sm leading-relaxed text-[#2E2D55] sm:text-base md:text-lg">
                Flores de Bach · Sanación con símbolos · Veterinaria con enfoque
                integral. Para animales y personas.
              </p>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-full bg-[#B8CDB0] px-7 py-3 font-sans text-sm font-bold text-[#2E2D55] transition hover:bg-[#A5BE9C]"
              >
                Reservá tu turno
              </a>

              
            </div>

            <div className="mx-auto flex w-full max-w-[420px] flex-col items-center md:max-w-none">
                <div className="h-64 w-64 shrink-0 overflow-hidden rounded-full border-[12px] border-[#EBC9DD] shadow-lg">
                  <Image
                    src="/images/imagen-marianela-y-gato.jpeg"
                    alt="Marianela junto a su gato"
                    width={900}
                    height={1100}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-4 border-t border-[#EBC9DD] pt-4 text-center">
                  <p className="font-serif text-lg italic leading-relaxed text-[#2E2D55] sm:text-xl md:text-2xl">
                    “Sanar lo más sutil del ser para volver al equilibrio.”
                  </p>
                  <p className="mt-2 font-sans text-sm font-semibold text-[#2E2D55]">
                    Marianela Vernetti
                  </p>
                </div>
              </div>

          </div>
      </section>

        <section
        id="quien-soy"
        className="flex min-h-[calc(100svh-47px)] items-center bg-[#FFFAF5] px-5 py-8 sm:px-6 sm:py-10 md:px-16 md:py-10"
      >
            <div className="mx-auto grid w-full max-w-6xl items- gap-10 sm:gap-12 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-[#4B4A7E]">
                  Conocé a Marianela
                </p>

                <h2 className="mb-8 font-serif text-4xl leading-tight text-[#4B4A7E] md:text-5xl">
                  <strong>Quién soy</strong>
                </h2>

                <div className="space-y-5 font-sans text-base leading-relaxed text-[#4B4A7E]">
                  <p>
                    Desde muy chica sentí una <strong>conexión especial con los animales</strong>.
                    No era solo amor: era un llamado a <strong>comprenderlos, cuidarlos,
                    curarlos y acompañarlos</strong> en sus procesos.
                  </p>

                  <p>
                    Ese llamado me llevó a estudiar <strong>Veterinaria</strong>, y en 2019 me
                    recibí. Con el tiempo entendí que <strong> el bienestar no se juega
                    solo en el cuerpo</strong>: las emociones, la energía y el vínculo
                    entre las personas y sus animales también forman parte de la
                    salud.
                  </p>

                  <p>
                    Así nació <strong>Dharma</strong>, un espacio de<strong>acompañamiento holístico e
                    integral para animales y personas.</strong>  Trabajo con <strong>flores de Bach
                    y sanación con símbolos,</strong> con una mirada que integra lo físico,
                    lo emocional y lo espiritual, sostenida en mi formación
                    veterinaria.
                  </p>

                  <p>
                    Creo que <strong>sanar es mirar al ser en su totalidad</strong>. Cuando
                    encontramos equilibrio en el cuerpo, la mente y el espíritu,
                    ese equilibrio también llega a quienes nos acompañan, y <strong>el
                    hogar se vuelve un lugar más armónico.</strong>
                  </p>

                  <p>
                    Si llegaste hasta acá, quizás este sea <strong>el comienzo de un
                    nuevo camino</strong> para vos y tu compañero animal. Te doy la
                    bienvenida.
                  </p>
                </div>

                
              </div>

              <div className="mx-auto w-full max-w-[420px] text-center">
                <Image
                  src="/images/marianela-quien-soy.jpeg"
                  alt="Marianela Vernetti"
                  width={900}
                  height={1100}
                  className="h-auto w-full rounded-3xl object-cover shadow-lg"
                />

                <p className="mt-4 font-serif text-lg font-semibold text-[#4B4A7E]">
                  Marianela Vernetti
                </p>
                
              </div>

              
            </div>
        </section>

        <section
        id="servicios"
        className="bg-[#9E9FCF] px-5 py-14 sm:px-6 sm:py-16 md:px-16 md:py-28"
      >
          <div className="mx-auto w-full max-w-6xl">
            <div className="mb-14">
                <h2 className="mb-8 font-serif text-4xl leading-tight text-[#2E2D55] md:text-5xl">
                  Terapias y acompañamiento
                </h2>

                  <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-4 leading-relaxed text-[#2E2D55]">
                      <p>
                        Cada proceso es único, porque cada vínculo también lo es.
                      </p>

                      <p>
                        Trabajo desde un abordaje integral, acompañando tanto al animal como a la persona. Muchas veces, lo que se manifiesta en uno también tiene algo para decirle al otro.
                      </p>

                      <p>
                        Integro mi formación veterinaria con una mirada holística, sumando herramientas terapéuticas que trabajan sobre lo emocional y lo energético, respetando siempre los tiempos de cada proceso.
                      </p>
                    </div>

                    <div className="rounded-3xl bg-[#FFFAF5] p-6 md:p-8">
                      <h3 className="mb-4 font-serif text-2xl text-[#2E2D55]">
                        Las sesiones están orientadas a
                      </h3>

                      <ul className="list-disc space-y-3 pl-5 leading-relaxed text-[#2E2D55]">
                        <li>Comprender lo que tu compañero animal viene a mostrarte</li>
                        <li>Acompañar procesos físicos, emocionales y energéticos</li>
                        <li>Armonizar el vínculo y generar mayor equilibrio</li>
                        <li>Brindar herramientas para sostener el proceso en el tiempo</li>
                      </ul>
                    </div>
                  </div>

              <div className="mt-8 rounded-3xl bg-[#FFFAF5] p-6 leading-relaxed text-[#2E2D55]">
                <p>
                  <strong>¿Cómo es una sesión?</strong> Videollamada de 1 hora aproximadamente. Hacemos una consulta y, en base a eso, se define el diagnóstico y cómo seguir.
                </p>
              </div>
            </div>

            <div className="grid items-start gap-5 sm:gap-6 md:grid-cols-3 md:gap-8 [&>article]:min-h-[280px] md:[&>article]:min-h-[320px]">
              <article className="flex flex-col rounded-3xl border border-[#EBC9DD] bg-[#FFFAF5] p-6 sm:p-8">
                <h3 className="mb-5 font-serif text-2xl text-[#4B4A7E]">
                  Veterinaria con enfoque integral
                </h3>

                <p className="mb-8 font-sans leading-relaxed text-[#4B4A7E]">
                  Medicina y herramientas holísticas para cuidar el cuerpo y las emociones de tu compañero animal.
                </p>

                <Link
                  href="/servicios/veterinaria-con-enfoque-integral"
                  className="mt-auto inline-block w-fit rounded-full bg-[#B8CDB0] px-6 py-3 font-sans font-bold text-[#2E2D55] transition hover:bg-[#A5BE9C]"
                >
                  Conocé más
                </Link>
              </article>

              <article className="flex flex-col rounded-3xl border border-[#EBC9DD] bg-[#FFFAF5] p-6 sm:p-8">
                <h3 className="mb-5 font-serif text-2xl text-[#4B4A7E]">
                  Terapia floral para humanos y animales
                </h3>

                <p className="mb-8 font-sans leading-relaxed text-[#4B4A7E]">
                  Flores de Bach para equilibrar las emociones: para vos, para tu animal o para los dos.
                </p>

                <Link
                  href="/servicios/terapia-floral"
                  className="mt-auto inline-block w-fit rounded-full bg-[#B8CDB0] px-6 py-3 font-sans font-bold text-[#2E2D55] transition hover:bg-[#A5BE9C]"
                >
                  Conocé más
                </Link>
              </article>

              <article className="flex flex-col rounded-3xl border border-[#EBC9DD] bg-[#FFFAF5] p-6 sm:p-8">
                <h3 className="mb-5 font-serif text-2xl text-[#4B4A7E]">
                  Sanación con símbolos
                </h3>

                <p className="mb-8 font-sans leading-relaxed text-[#4B4A7E]">
                  Un trabajo energético para armonizar y liberar lo que no siempre se ve, pero se siente.
                </p>

                <Link
                  href="/servicios/sanacion-con-simbolos"
                  className="mt-auto inline-block w-fit rounded-full bg-[#B8CDB0] px-6 py-3 font-sans font-bold text-[#2E2D55] transition hover:bg-[#A5BE9C]"
                >
                  Conocé más
                </Link>
              </article>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-3xl space-y-4 text-center font-sans text-xl leading-relaxed text-[#4B4A7E] md:text-2xl">
            <p>
              Cada proceso es único... y se acompaña desde
              <strong> el respeto, la conciencia y la escucha.</strong>
            </p>

            <p>
              Si sentís el llamado,
              <strong> te invito a comenzar este camino.</strong>
            </p>
          </div>
        </section>

        {/* TESTIMONIOS */}
        <Testimonials />

        {/* CONTACTO */}
          <section
            id="contacto"
            className="bg-[#9E9FCF] px-5 py-16 sm:px-6 sm:py-20 md:px-16 md:py-28"
          >
            <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-2 md:items-center">
              <div>
                <p className="mb-4 font-sans text-sm font-bold uppercase tracking-[0.2em] text-[#2E2D55]">
                  Contacto y turnos
                </p>

                <h2 className="mb-6 font-serif text-4xl leading-tight text-[#2E2D55] md:text-5xl">
                  Empecemos este camino
                </h2>

                <p className="mb-8 max-w-xl font-sans text-lg leading-relaxed text-[#2E2D55]">
                  Los turnos se coordinan por WhatsApp. Escribime y coordinamos el encuentro.
                </p>

                <a
                  href="https://wa.me/5491156902502"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#FFFFFF", backgroundColor: "#4B4A7E" }}
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 font-sans text-base font-bold shadow-sm transition-colors hover:bg-[#2E2D55]"
                >
                  <span style={{ color: "#FFFFFF", opacity: 1 }}>
                    Escribime por WhatsApp
                  </span>
                </a>
              </div>

              <div className="rounded-3xl border border-white/60 bg-[#FFFAF5] p-7 sm:p-9">
                <div className="mb-7">
                  <h3 className="mb-3 font-serif text-2xl text-[#4B4A7E]">
                    Modalidad de atención
                  </h3>

                  <p className="font-sans leading-relaxed text-[#4B4A7E]">
                    En CABA: presencial a domicilio u online.
                    <br />
                    Resto del país y exterior: online, por videollamada.
                  </p>
                </div>

                <div className="mb-7 border-t border-[#EBC9DD] pt-6">
                  <h3 className="mb-3 font-serif text-2xl text-[#4B4A7E]">
                    Horarios
                  </h3>

                  <p className="font-sans text-[#4B4A7E]">
                    Lunes a viernes, de 10 a 18 hs.
                  </p>
                </div>

                <div className="border-t border-[#EBC9DD] pt-6">
                  <h3 className="mb-3 font-serif text-2xl text-[#4B4A7E]">
                    También podés encontrarme en
                  </h3>

                  <a
                    href="https://www.instagram.com/dharma.terapias.holisticas/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans font-bold text-[#4B4A7E] underline underline-offset-4"
                  >
                    Instagram · @dharma.terapias.holisticas
                  </a>

                  <p className="mt-5 font-sans text-sm text-[#4B4A7E]">
                    Marianela Vernetti · MN 10241
                  </p>
                </div>
              </div>
            </div>
          </section>

          
          {/* FOOTER */}
          <footer className="bg-[#4B4A7E] px-5 py-3 sm:px-6">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
              <h2 className="font-serif text-xl font-semibold tracking-widest text-[#FFFAF5]">
                DHARMA
              </h2>
              <p className="mt-1 font-sans text-xs text-[#EBC9DD]">
                Veterinaria y terapias holísticas
              </p>
              <p className="mt-2 max-w-xl font-serif text-sm italic leading-relaxed text-[#FFFAF5]">
                Sanar lo más sutil del ser para volver al equilibrio.
              </p>
              <div className="my-2 h-px w-10 bg-[#9E9FCF]" />
              <p className="font-serif text-sm text-[#FFFAF5]">
                Marianela Vernetti
              </p>
              <p className="mt-0.5 font-sans text-xs text-[#EBC9DD]">
                MN 10241
              </p>
              <p className="mt-3 font-sans text-[10px] text-[#EBC9DD]">
                © 2026 DHARMA. Todos los derechos reservados.
              </p>
            </div>
          </footer>

    </main>
  );
}