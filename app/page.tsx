import Image from "next/image";
import Link from "next/link";
import Testimonials from "./components/Testimonials";
import Navbar from "./components/Navbar";

const WHATSAPP_URL = "https://wa.me/5491156902502";

export default function Home() {
  return (
    <main>
      <Navbar />

      <section
        id="inicio"
        className="flex items-center bg-[#9E9FCF] px-5 py-8 sm:px-8 sm:py-10 md:px-10 lg:min-h-[calc(100svh-47px)] lg:px-16 lg:py-6">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
              <h1 className="mb-4 font-serif text-3xl leading-tight text-[#2E2D55] sm:text-4xl md:text-5xl lg:text-6xl">
                Bienestar integral para vos y tu compañero animal
              </h1>

              <p className="mx-auto mb-6 max-w-2xl font-sans text-sm leading-relaxed text-[#2E2D55] sm:text-base md:text-lg lg:mx-0">
                Flores de Bach · Sanación con símbolos · Para humanos y animales · Veterinaria con enfoque
                integral. 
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
                <div className="h-44 w-44 shrink-0 overflow-hidden rounded-full border-8 border-[#EBC9DD] shadow-lg sm:h-56 sm:w-56 md:h-60 md:w-60 lg:h-64 lg:w-64 lg:border-[12px]">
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
                    Así nació <strong>Dharma</strong>, un espacio de <strong>acompañamiento holístico e
                    integral.</strong>  Trabajo con <strong>flores de Bach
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
                  className="h-auto w-full rounded-none border-8 border-[#EBC9DD] object-contain shadow-lg lg:border-[12px]"
                />

                <p className="mt-4 font-serif text-lg font-semibold text-[#4B4A7E]">
                  Marianela Vernetti
                </p>
                
              </div>

              
            </div>
        </section>

        <section
        id="servicios"
        className="bg-[#9E9FCF] px-5 py-10 sm:px-8 sm:py-12 md:px-10 md:py-16 lg:px-16 lg:py-28"
      >
          <div className="mx-auto w-full max-w-6xl">
            <div className="mb-14">
                <h2 className="mb-8 font-serif text-4xl leading-tight text-[#2E2D55] md:text-5xl">
                  Terapias y acompañamiento
                </h2>

                  <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2">
                    <div className="space-y-4 leading-relaxed text-[#2E2D55]">
                      <p>
                        Cada proceso es único, porque cada vínculo también lo es.
                      </p>

                      <p>
                        Acompaño tanto al animal como a la persona, entendiendo que ambos formamos parte de una misma conexión. <strong>Somos espejo:</strong> ambos nos reflejamos y vivimos aprendizajes mutuos.
                      </p>

                      <p>
                        Integro mi formación veterinaria con una <strong>mirada holística</strong>, sumando herramientas terapéuticas que trabajan sobre lo <strong>emocional</strong> y lo <strong>energético</strong>, acompañando de manera respetuosa los tiempos de cada uno.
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

            <div className="flex w-full min-w-0 max-w-full snap-x snap-mandatory items-stretch gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>article]:w-[85%] [&>article]:shrink-0 [&>article]:snap-start [&>article]:min-h-[280px] sm:[&>article]:w-[calc((100%-1.25rem)/2)] lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:[&>article]:w-auto lg:[&>article]:min-h-[320px]">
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
            <p className="mt-3 text-center font-sans text-sm italic text-[#2E2D55] lg:hidden">
              ← Deslizá para conocer más servicios →
            </p>
          </div>

          <div className="relative mx-auto mt-8 max-w-3xl space-y-4 text-center font-sans text-base leading-relaxed text-[#4B4A7E] sm:mt-10 sm:text-lg md:text-xl lg:mt-12 lg:text-2xl">

              <Image
                src="/images/rama-decorativa.png"
                alt=""
                width={300}
                height={225}
                className="pointer-events-none absolute -right-48 -bottom-12 hidden w-48 rotate-[-15deg] object-contain brightness-0 invert opacity-80 xl:block"
              />
            <p>
              Te acompaño desde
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
            className="bg-[#9E9FCF] px-5 py-10 sm:px-8 sm:py-12 md:px-10 md:py-16 lg:px-16 lg:py-28"
          >
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-2 lg:items-center lg:gap-12">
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
                  style={{ color: "#2E2D55", backgroundColor: "#B8CDB0" }}
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 font-sans text-base font-bold shadow-sm transition-colors hover:bg-[#2E2D55]"
                >
                  <span style={{ color: "#2E2D55", opacity: 1 }}>
                    Escribime por WhatsApp
                  </span>
                </a>
                
              </div>

              <div className="rounded-3xl border border-white/60 bg-[#FFFAF5] p-5 sm:p-7 lg:p-9">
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
                    className="break-all font-sans text-sm font-bold text-[#4B4A7E] underline underline-offset-4 sm:text-base lg:break-normal"
                  >
                    Instagram · @dharma.terapias.holisticas
                  </a>

                  
                </div>
              </div>
              
            </div>
          </section>

          
          {/* FOOTER */}
          <footer className="bg-[#4B4A7E] px-4 py-4 sm:px-6 sm:py-5">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">

              <p className="font-serif text-base !text-[#FFFAF5]">
                Marianela Vernetti
              </p>

              <p className="mt-3 font-sans text-[10px] leading-relaxed !text-[#EBC9DD] sm:mt-4 sm:text-xs">
                © 2026 DHARMA TERAPIAS HOLISTICAS. Todos los derechos reservados.
              </p>
            </div>
          </footer>

    </main>
  );
}