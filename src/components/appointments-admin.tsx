"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";

type AppointmentRequest = {
  id: string;
  appointment_date: string;
  start_time: string;
  status: "pending" | "confirmed";
  patient_name: string | null;
  created_at: string;
};

type ViewState = "loading" | "signed_out" | "signed_in" | "unconfigured";

function formatAppointmentDate(date: string) {
  return new Intl.DateTimeFormat("es-EC", {
    dateStyle: "full",
    timeZone: "America/Guayaquil",
  }).format(new Date(`${date}T12:00:00-05:00`));
}

export function AppointmentsAdmin({
  authConfigured,
}: {
  authConfigured: boolean;
}) {
  const [viewState, setViewState] = useState<ViewState>(
    authConfigured ? "loading" : "unconfigured",
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [requests, setRequests] = useState<AppointmentRequest[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyRequestId, setBusyRequestId] = useState<string | null>(null);

  async function loadRequests() {
    const response = await fetch("/api/admin/appointments", {
      cache: "no-store",
    });
    const result: unknown = await response.json();

    if (!response.ok) {
      const message =
        typeof result === "object" &&
        result !== null &&
        "error" in result &&
        typeof result.error === "string"
          ? result.error
          : "No pudimos cargar las solicitudes.";
      throw new Error(message);
    }

    if (!Array.isArray(result)) {
      throw new Error("La respuesta de solicitudes no tiene el formato esperado.");
    }

    setRequests(result as AppointmentRequest[]);
  }

  useEffect(() => {
    if (!authConfigured) {
      return;
    }

    let active = true;
    const supabase = createClient();

    void supabase.auth.getSession().then(async ({ data, error }) => {
      if (!active) {
        return;
      }

      if (error || !data.session) {
        setViewState("signed_out");
        return;
      }

      try {
        await loadRequests();
        if (active) {
          setViewState("signed_in");
        }
      } catch (loadError) {
        if (!active) {
          return;
        }
        setErrorMessage(
          loadError instanceof Error
            ? loadError.message
            : "No pudimos cargar las solicitudes.",
        );
        if (loadError instanceof Error && loadError.message.includes("cuenta autorizada")) {
          await supabase.auth.signOut();
          setViewState("signed_out");
        } else {
          setViewState("signed_in");
        }
      }
    });

    return () => {
      active = false;
    };
  }, [authConfigured]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMessage("No pudimos iniciar sesión. Revisa el correo y la contraseña.");
      setIsSubmitting(false);
      return;
    }

    try {
      await loadRequests();
      setViewState("signed_in");
      setPassword("");
    } catch (loadError) {
      await supabase.auth.signOut();
      setErrorMessage(
        loadError instanceof Error
          ? loadError.message
          : "No pudimos abrir el panel del doctor.",
      );
      setViewState("signed_out");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDecision(
    request: AppointmentRequest,
    status: "confirmed" | "declined",
  ) {
    setBusyRequestId(request.id);
    setErrorMessage("");

    try {
      const response = await fetch("/api/admin/appointments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: request.id, status }),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "No pudimos actualizar la solicitud.";
        throw new Error(message);
      }

      await loadRequests();
    } catch (decisionError) {
      setErrorMessage(
        decisionError instanceof Error
          ? decisionError.message
          : "No pudimos actualizar la solicitud.",
      );
    } finally {
      setBusyRequestId(null);
    }
  }

  async function handleSignOut() {
    const { error } = await createClient().auth.signOut();
    if (error) {
      setErrorMessage("No pudimos cerrar la sesión. Inténtalo otra vez.");
      return;
    }
    setRequests([]);
    setErrorMessage("");
    setViewState("signed_out");
  }

  if (viewState === "unconfigured") {
    return (
      <p className="appointments__error" role="alert">
        El acceso del doctor todavía no está configurado. Añade la cuenta autorizada
        y las credenciales públicas de Supabase a la configuración del sitio.
      </p>
    );
  }

  if (viewState === "loading") {
    return (
      <p aria-live="polite" className="appointments__loading">
        Comprobando acceso…
      </p>
    );
  }

  if (viewState === "signed_out") {
    return (
      <section aria-labelledby="admin-sign-in-title" className="admin-panel">
        <h2 id="admin-sign-in-title">Iniciar sesión</h2>
        <p>Usa la cuenta autorizada para el doctor.</p>
        <form className="admin-sign-in" onSubmit={handleSignIn}>
          <label htmlFor="admin-email">Correo electrónico</label>
          <input
            autoComplete="username"
            id="admin-email"
            onChange={(event) => setEmail(event.target.value)}
            required
            type="email"
            value={email}
          />
          <label htmlFor="admin-password">Contraseña</label>
          <input
            autoComplete="current-password"
            id="admin-password"
            onChange={(event) => setPassword(event.target.value)}
            required
            type="password"
            value={password}
          />
          {errorMessage && (
            <p className="appointments__error" role="alert">
              {errorMessage}
            </p>
          )}
          <button className="button button--dark" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Ingresando…" : "Ingresar"}
          </button>
        </form>
      </section>
    );
  }

  const pendingRequests = requests.filter((request) => request.status === "pending");
  const confirmedRequests = requests.filter((request) => request.status === "confirmed");

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard__toolbar">
        <p>
          {pendingRequests.length} solicitud{pendingRequests.length === 1 ? "" : "es"} pendiente
          {pendingRequests.length === 1 ? "" : "s"}
        </p>
        <button className="appointment-dialog__cancel" onClick={handleSignOut} type="button">
          Cerrar sesión
        </button>
      </div>
      {errorMessage && (
        <p className="appointments__error" role="alert">
          {errorMessage}
        </p>
      )}

      <section aria-labelledby="pending-requests-title">
        <h2 id="pending-requests-title">Solicitudes pendientes</h2>
        {pendingRequests.length === 0 ? (
          <p className="admin-dashboard__empty">No hay solicitudes pendientes.</p>
        ) : (
          <ul className="admin-request-list">
            {pendingRequests.map((request) => (
              <li className="admin-request" key={request.id}>
                <div>
                  <p className="admin-request__name">
                    {request.patient_name || "Nombre no disponible"}
                  </p>
                  <p>{formatAppointmentDate(request.appointment_date)}</p>
                  <p>
                    {request.start_time.slice(0, 5)}–{String(Number(request.start_time.slice(0, 2)) + 1).padStart(2, "0")}:00 · hora de Ecuador
                  </p>
                </div>
                <div className="admin-request__actions">
                  <button
                    className="button button--dark"
                    disabled={busyRequestId === request.id}
                    onClick={() => void handleDecision(request, "confirmed")}
                    type="button"
                  >
                    {busyRequestId === request.id ? "Guardando…" : "Confirmar"}
                  </button>
                  <button
                    className="button button--outline"
                    disabled={busyRequestId === request.id}
                    onClick={() => void handleDecision(request, "declined")}
                    type="button"
                  >
                    Declinar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="confirmed-requests-title">
        <h2 id="confirmed-requests-title">Citas confirmadas</h2>
        {confirmedRequests.length === 0 ? (
          <p className="admin-dashboard__empty">No hay citas confirmadas.</p>
        ) : (
          <ul className="admin-request-list admin-request-list--confirmed">
            {confirmedRequests.map((request) => (
              <li className="admin-request" key={request.id}>
                <div>
                  <p className="admin-request__name">
                    {request.patient_name || "Nombre no disponible"}
                  </p>
                  <p>{formatAppointmentDate(request.appointment_date)}</p>
                  <p>
                    {request.start_time.slice(0, 5)}–{String(Number(request.start_time.slice(0, 2)) + 1).padStart(2, "0")}:00 · hora de Ecuador
                  </p>
                </div>
                <span className="admin-request__status">Confirmada</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
