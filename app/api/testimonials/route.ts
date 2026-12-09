import { NextResponse } from "next/server";
import { createSupabaseServer } from "@/app/lib/supabase-server";

export async function GET() {
  const supabase = createSupabaseServer();

  const { data, error } = await supabase
    .from("testimonials")
    .select("id, name, detail, text, image_url, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { error: "No se pudieron obtener los testimonios." },
      { status: 500 }
    );
  }

  return NextResponse.json(data);
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const name = String(formData.get("name") ?? "").trim();
    const detail = String(formData.get("detail") ?? "").trim();
    const text = String(formData.get("text") ?? "").trim();
    const token = String(formData.get("token") ?? "");

    if (
      name.length < 2 ||
      name.length > 100 ||
      detail.length > 150 ||
      text.length < 10 ||
      text.length > 3000
    ) {
      return NextResponse.json(
        { error: "Revisá los datos ingresados." },
        { status: 400 }
      );
    }

    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY!,
          response: token,
        }),
      }
    );

    const result = await verification.json();

    if (!verification.ok || !result.success) {
      return NextResponse.json(
        { error: "No se pudo verificar la seguridad." },
        { status: 403 }
      );
    }

    const supabase = createSupabaseServer();
    const image = formData.get("image");
let imageUrl: string | null = null;
let imagePath: string | null = null;

if (image instanceof File && image.size > 0) {
  const formats: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  const extension = formats[image.type];

  if (!extension || image.size > 4 * 1024 * 1024) {
    return NextResponse.json(
      { error: "La imagen debe ser JPG, PNG o WebP y pesar menos de 4 MB." },
      { status: 400 }
    );
  }

  imagePath = `${crypto.randomUUID()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from("testimonial-images")
    .upload(imagePath, image, {
      contentType: image.type,
      upsert: false,
    });

  if (uploadError) {
  console.error("Error de Supabase Storage:", uploadError);

  return NextResponse.json(
    { error: "No se pudo subir la fotografía." },
    { status: 500 }
  );
}

  const { data } = supabase.storage
    .from("testimonial-images")
    .getPublicUrl(imagePath);

  imageUrl = data.publicUrl;
}

    const { error } = await supabase
      .from("testimonials")
      .insert({
        name,
        detail,
        text,
        image_url: imageUrl,
      });

    if (error) {
  if (imagePath) {
    await supabase.storage
      .from("testimonial-images")
      .remove([imagePath]);
  }

  return NextResponse.json(
    { error: "No se pudo publicar el testimonio." },
    { status: 500 }
  );
}

    return NextResponse.json(
      { success: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Ocurrió un error inesperado." },
      { status: 500 }
    );
  }
}