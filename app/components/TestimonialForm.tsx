"use client";

import { useRef, useState, type FormEvent } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";

export default function TestimonialForm({
  onPublished,
}: {
  onPublished: () => void;
}) {
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const turnstileRef = useRef<TurnstileInstance>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("token", token);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/testimonials", {
        method: "POST",
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "No se pudo publicar.");
      }

      form.reset();
      setMessage("¡Gracias por compartir tu experiencia!");
      onPublished();
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado."
      );
    } finally {
      setLoading(false);
      setToken("");
      turnstileRef.current?.reset();
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-[#9E9FCF] bg-white px-4 py-3 font-sans text-[#4B4A7E] outline-none focus:ring-2 focus:ring-[#9E9FCF]";

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 w-full max-w-2xl space-y-5 rounded-3xl bg-[#EBC9DD]/40 p-4 font-sans text-[#4B4A7E] sm:p-6 md:p-8 lg:mt-10"
    >
      <h3 className="font-serif text-3xl">
        Compartí tu experiencia
      </h3>

      <input
        name="name"
        placeholder="Tu nombre"
        aria-label="Tu nombre"
        minLength={2}
        maxLength={100}
        required
        className={fieldClass}
      />

      <input
        name="detail"
        placeholder="Nombre de tu compañero animal (opcional)"
        aria-label="Nombre del animal"
        maxLength={150}
        className={fieldClass}
      />

      <textarea
        name="text"
        placeholder="Contanos tu experiencia..."
        aria-label="Tu testimonio"
        minLength={10}
        maxLength={3000}
        rows={6}
        required
        className={fieldClass}
      />

      <label className="block">
        <span className="mb-2 block font-semibold">
          Fotografía (opcional)
        </span>

        <input
          type="file"
          name="image"
          accept="image/jpeg,image/png,image/webp"
          className="w-full text-sm file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-[#B8CDB0] file:px-5 file:py-3 file:font-sans file:font-bold file:text-[#2E2D55] hover:file:bg-[#A5BE9C]"
        />

        <span className="mt-2 block text-xs">
          JPG, PNG o WebP. Máximo 4 MB.
        </span>
      </label>

      <p className="text-sm">
        Al publicar, aceptás que tu testimonio y la fotografía
        que adjuntes sean visibles públicamente.
      </p>

      <Turnstile
        ref={turnstileRef}
        siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
        options={{
          size: "flexible",
          theme: "light",
        }}
        onSuccess={setToken}
        onExpire={() => setToken("")}
        onError={() => setToken("")}
      />

      <button
        type="submit"
        disabled={loading || !token}
        className="rounded-full bg-[#B8CDB0] px-7 py-3 font-bold text-[#2E2D55] transition hover:bg-[#A5BE9C] disabled:opacity-50"
      >
        {loading ? "Publicando..." : "Publicar testimonio"}
      </button>

      {message && (
        <p role="status" className="text-sm font-semibold">
          {message}
        </p>
      )}
    </form>
  );
}