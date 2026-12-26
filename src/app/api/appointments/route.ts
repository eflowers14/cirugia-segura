import type { EventInput } from "@fullcalendar/core";
import { createAdminClient } from "@/lib/supabase/admin";

const appointmentStatuses = ["pending", "confirmed"] as const;
const availableStartHours = new Set([
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
]);
const guayaquilDateFormatter = new Intl.DateTimeFormat("en-CA", {
  day: "2-digit",
  hour: "2-digit",
  hourCycle: "h23",
  minute: "2-digit",
  month: "2-digit",
  timeZone: "America/Guayaquil",
  year: "numeric",
});
type AppointmentRow = {
  id: string;
  appointment_date: string;
  start_time: string;
  status: (typeof appointmentStatuses)[number];
};

function getGuayaquilDateTime() {
  const parts = guayaquilDateFormatter.formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return {
    date: `${values.year}-${values.month}-${values.day}`,
    time: `${values.hour}:${values.minute}`,
  };
}

function isValidDate(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function isClinicOpenDate(value: string) {
  const date = new Date(`${value}T12:00:00.000Z`);
  return date.getUTCDay() !== 0;
}

function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}

function getMissingConfiguration() {
  if (!isSupabaseConfigured()) {
    return "las credenciales públicas de Supabase";
  }
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return "la credencial privada del servidor de Supabase";
  }
  if (!process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "")) {
    return "WhatsApp";
  }
  if (
    !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    !process.env.TURNSTILE_SECRET_KEY
  ) {
    return "protección anti-spam";
  }
  return null;
}

function nextDate(date: string) {
  const value = new Date(`${date}T00:00:00.000Z`);
  value.setUTCDate(value.getUTCDate() + 1);
  return value.toISOString().slice(0, 10);
}

export async function GET(request: Request) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    !process.env.SUPABASE_SERVICE_ROLE_KEY
  ) {
    return Response.json(
      { error: "El calendario aún no está configurado." },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(request.url);
  const start = searchParams.get("start")?.slice(0, 10);
  const end = searchParams.get("end")?.slice(0, 10);

  if (!isValidDate(start) || !isValidDate(end) || start >= end) {
    return Response.json({ error: "El rango de fechas no es válido." }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("appointment_requests")
    .select("id, appointment_date, start_time, status")
    .gte("appointment_date", start)
    .lt("appointment_date", end)
    .in("status", [...appointmentStatuses])
    .order("appointment_date")
    .order("start_time");

  if (error) {
    console.error("Could not load appointment slots:", error);
    return Response.json(
      { error: "No pudimos consultar la disponibilidad. Inténtalo más tarde." },
      { status: 500 },
    );
  }

  const appointments = (data ?? []) as AppointmentRow[];
  const events: EventInput[] = appointments.map((appointment) => {
    const hour = Number(appointment.start_time.slice(0, 2));
    const startTime = appointment.start_time.slice(0, 5);
    const endTime = `${String(hour + 1).padStart(2, "0")}:00`;

    return {
      id: appointment.id,
      title: appointment.status === "confirmed" ? "Confirmada" : "Pendiente",
      start: `${appointment.appointment_date}T${startTime}:00-05:00`,
      end: `${appointment.appointment_date}T${endTime}:00-05:00`,
      backgroundColor:
        appointment.status === "confirmed" ? "#b42318" : "#f2c94c",
      borderColor:
        appointment.status === "confirmed" ? "#b42318" : "#d5a917",
      textColor: appointment.status === "confirmed" ? "#ffffff" : "#322800",
      extendedProps: { status: appointment.status },
    };
  });

  const confirmedByDate = new Map<string, Set<string>>();

  for (const appointment of appointments) {
    if (appointment.status !== "confirmed") {
      continue;
    }

    const times = confirmedByDate.get(appointment.appointment_date) ?? new Set();
    times.add(appointment.start_time.slice(0, 5));
    confirmedByDate.set(appointment.appointment_date, times);
  }

  for (const [date, times] of confirmedByDate) {
    if (times.size !== availableStartHours.size || [...availableStartHours].some((time) => !times.has(time))) {
      continue;
    }

    events.push({
      id: `fully-booked-${date}`,
      title: "Agenda completa",
      start: date,
      end: nextDate(date),
      allDay: true,
      display: "background",
      backgroundColor: "#b42318",
      classNames: ["appointment-event--fully-booked"],
      extendedProps: { fullyBooked: true },
    });
  }

  return Response.json(events, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const missingConfiguration = getMissingConfiguration();
  if (missingConfiguration) {
    return Response.json(
      { error: `Falta configurar ${missingConfiguration} para solicitar citas.` },
      { status: 503 },
    );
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
    !("appointment_date" in payload) ||
    !("start_time" in payload) ||
    !("patient_name" in payload) ||
    !("turnstileToken" in payload) ||
    !isValidDate(payload.appointment_date) ||
    typeof payload.start_time !== "string" ||
    !availableStartHours.has(payload.start_time) ||
    typeof payload.patient_name !== "string" ||
    payload.patient_name.trim().length < 2 ||
    payload.patient_name.trim().length > 80 ||
    typeof payload.turnstileToken !== "string" ||
    payload.turnstileToken.length === 0 ||
    payload.turnstileToken.length > 2048
  ) {
    return Response.json({ error: "Selecciona una fecha y hora disponibles." }, { status: 400 });
  }

  const { date: today, time: currentTime } = getGuayaquilDateTime();
  if (
    payload.appointment_date < today ||
    (payload.appointment_date === today && payload.start_time <= currentTime)
  ) {
    return Response.json(
      { error: "La hora seleccionada ya pasó. Elige otra, por favor." },
      { status: 400 },
    );
  }

  if (!isClinicOpenDate(payload.appointment_date)) {
    return Response.json(
      { error: "El consultorio no atiende los domingos. Elige otro día." },
      { status: 400 },
    );
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecret) {
    return Response.json(
      { error: "La protección anti-spam aún no está configurada." },
      { status: 503 },
    );
  }

  let turnstileResult: { success?: boolean; action?: string; hostname?: string };
  try {
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          secret: turnstileSecret,
          response: payload.turnstileToken,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!verification.ok) {
      console.error("Cloudflare Turnstile verification returned:", verification.status);
      return Response.json(
        { error: "No pudimos verificar la protección anti-spam. Inténtalo otra vez." },
        { status: 503 },
      );
    }

    turnstileResult = await verification.json();
  } catch (error) {
    console.error("Cloudflare Turnstile verification failed:", error);
    return Response.json(
      { error: "No pudimos verificar la protección anti-spam. Inténtalo otra vez." },
      { status: 503 },
    );
  }

  const requestHostname = new URL(request.url).hostname;
  if (
    !turnstileResult.success ||
    turnstileResult.action !== "appointment_request" ||
    turnstileResult.hostname !== requestHostname
  ) {
    return Response.json(
      { error: "La verificación expiró o no fue válida. Inténtalo otra vez." },
      { status: 400 },
    );
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("appointment_requests").insert({
    appointment_date: payload.appointment_date,
    patient_name: payload.patient_name.trim(),
    start_time: payload.start_time,
    status: "pending",
  });

  if (error?.code === "23505") {
    return Response.json(
      { error: "Ese horario acaba de ocuparse. Elige otro, por favor." },
      { status: 409 },
    );
  }

  if (error) {
    console.error("Could not create appointment request:", error);
    return Response.json(
      { error: "No pudimos registrar la solicitud. Inténtalo más tarde." },
      { status: 500 },
    );
  }

  return Response.json({ status: "pending" }, { status: 201 });
}
