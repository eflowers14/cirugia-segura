import { createAdminClient } from "@/lib/supabase/admin";
import { authorizeAppointmentAdmin } from "@/lib/supabase/appointment-admin";

const appointmentStatuses = ["pending", "confirmed"] as const;

export async function GET() {
  const authorization = await authorizeAppointmentAdmin();
  if (!authorization.authorized) {
    return authorization.response;
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("appointment_requests")
    .select("id, appointment_date, start_time, status, patient_name, created_at")
    .in("status", [...appointmentStatuses])
    .order("appointment_date")
    .order("start_time");

  if (error) {
    console.error("Could not load doctor appointment requests:", error);
    return Response.json(
      { error: "No pudimos cargar las solicitudes. Inténtalo otra vez." },
      { status: 500 },
    );
  }

  return Response.json(data ?? [], {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PATCH(request: Request) {
  const authorization = await authorizeAppointmentAdmin();
  if (!authorization.authorized) {
    return authorization.response;
  }

  const origin = request.headers.get("origin");
  let originMatchesRequest = false;
  try {
    originMatchesRequest =
      origin !== null && new URL(origin).origin === new URL(request.url).origin;
  } catch {
    originMatchesRequest = false;
  }
  if (!originMatchesRequest) {
    return Response.json({ error: "La solicitud no es válida." }, { status: 403 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "La solicitud no tiene un formato válido." }, { status: 400 });
  }

  if (
    typeof payload !== "object" ||
    payload === null ||
    !("id" in payload) ||
    typeof payload.id !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(payload.id) ||
    !("status" in payload) ||
    (payload.status !== "confirmed" && payload.status !== "declined")
  ) {
    return Response.json({ error: "Selecciona una solicitud y una respuesta válida." }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("appointment_requests")
    .update({ status: payload.status })
    .eq("id", payload.id)
    .eq("status", "pending")
    .select("id, status")
    .maybeSingle();

  if (error) {
    console.error("Could not update doctor appointment request:", error);
    return Response.json(
      { error: "No pudimos actualizar la solicitud. Inténtalo otra vez." },
      { status: 500 },
    );
  }

  if (!data) {
    return Response.json(
      { error: "La solicitud ya fue atendida o ya no está disponible. Actualiza la lista." },
      { status: 409 },
    );
  }

  return Response.json(data);
}
