import { createClient } from "@/lib/supabase/server";

export async function authorizeAppointmentAdmin() {
  const allowedEmail = process.env.SUPABASE_ADMIN_EMAIL?.trim().toLowerCase();
  if (!allowedEmail) {
    return {
      authorized: false as const,
      response: Response.json(
        { error: "El acceso del doctor todavía no está configurado." },
        { status: 503 },
      ),
    };
  }

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return {
      authorized: false as const,
      response: Response.json(
        { error: "La autenticación de Supabase todavía no está configurada." },
        { status: 503 },
      ),
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || user.email?.trim().toLowerCase() !== allowedEmail) {
    return {
      authorized: false as const,
      response: Response.json(
        { error: "Inicia sesión con la cuenta autorizada del doctor." },
        { status: 401 },
      ),
    };
  }

  return { authorized: true as const };
}
