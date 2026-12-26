"use client";

import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { type DateClickArg } from "@fullcalendar/interaction";
import luxonPlugin from "@fullcalendar/luxon3";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import esLocale from "@fullcalendar/core/locales/es";
import type { EventInput, EventSourceFuncArg } from "@fullcalendar/core";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { preconnect } from "react-dom";
import Link from "next/link";
import { getWhatsAppHref } from "@/lib/site";

type AppointmentsCalendarProps = {
  bookingConfigured: boolean;
  turnstileSiteKey: string | null;
};

type SelectedSlot = {
  date: string;
  time: string;
};

type RequestState = {
  message: string;
};

type CalendarStatus = "loading" | "ready" | "error";

const appointmentHours = Array.from({ length: 9 }, (_, index) => {
  const hour = String(index + 8).padStart(2, "0");
  return { value: `${hour}:00`, label: `${hour}:00` };
});

const guayaquilWeekdayFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Guayaquil",
  weekday: "short",
});

function formatSelectedDate(date: string) {
  return new Intl.DateTimeFormat("es-EC", {
    dateStyle: "full",
    timeZone: "America/Guayaquil",
  }).format(new Date(`${date}T12:00:00-05:00`));
}

async function loadAppointments(
  fetchInfo: EventSourceFuncArg,
): Promise<EventInput[]> {
  const params = new URLSearchParams({
    start: fetchInfo.startStr.slice(0, 10),
    end: fetchInfo.endStr.slice(0, 10),
  });
  const response = await fetch(`/api/appointments?${params}`, {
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
        : "No pudimos consultar la disponibilidad.";
    throw new Error(message);
  }

  if (!Array.isArray(result)) {
    throw new Error("La respuesta del calendario no tiene el formato esperado.");
  }

  return result as EventInput[];
}

export function AppointmentsCalendar({
  bookingConfigured,
  turnstileSiteKey,
}: AppointmentsCalendarProps) {
  const calendarRef = useRef<FullCalendar>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);
  const isRequestConfigured = bookingConfigured && Boolean(turnstileSiteKey);
  if (isRequestConfigured) {
    preconnect("https://challenges.cloudflare.com", {
      crossOrigin: "anonymous",
    });
  }
  const [calendarStatus, setCalendarStatus] = useState<CalendarStatus>(
    isRequestConfigured ? "loading" : "error",
  );
  const [calendarError, setCalendarError] = useState(
    isRequestConfigured ? "" : "La agenda todavía no está configurada para recibir solicitudes.",
  );
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [patientName, setPatientName] = useState("");
  const [requestState, setRequestState] = useState<RequestState | null>(null);
  const [requestError, setRequestError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");

  const whatsappHref = useMemo(
    () => (requestState ? getWhatsAppHref(requestState.message) : ""),
    [requestState],
  );

  const handleEvents = useCallback(
    async (fetchInfo: EventSourceFuncArg): Promise<EventInput[]> => {
      if (!isRequestConfigured) {
        setCalendarStatus("error");
        return [];
      }

      setCalendarError("");
      try {
        const events = await loadAppointments(fetchInfo);
        setCalendarStatus("ready");
        return events;
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "No pudimos consultar la disponibilidad.";
        setCalendarError(message);
        setCalendarStatus("error");
        return [];
      }
    },
    [isRequestConfigured],
  );

  function handleDateClick(info: DateClickArg) {
    if (calendarStatus !== "ready") {
      return;
    }

    if (guayaquilWeekdayFormatter.format(info.date) === "Sun") {
      return;
    }

    if (info.allDay) {
      calendarRef.current?.getApi().changeView("timeGridDay", info.dateStr);
      return;
    }

    const [date, timeWithOffset] = info.dateStr.split("T");
    const time = timeWithOffset?.slice(0, 5);
    if (!date || !time || !appointmentHours.some((slot) => slot.value === time)) {
      return;
    }

    setPatientName("");
    setRequestError("");
    setRequestState(null);
    setSelectedSlot({ date, time });
  }

  async function handleRequestSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSlot || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setRequestError("");

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointment_date: selectedSlot.date,
          patient_name: patientName.trim(),
          start_time: selectedSlot.time,
          turnstileToken,
        }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "No pudimos registrar la solicitud.";
        throw new Error(message);
      }

      const message = [
        `Hola, soy ${patientName.trim()}.`,
        `Quisiera solicitar una cita para el ${formatSelectedDate(selectedSlot.date)} a las ${selectedSlot.time} (hora de Ecuador).`,
        "Por favor, confirmen si este horario está disponible. Gracias.",
      ].join(" ");

      setRequestState({ message });
      setSelectedSlot(null);
      setTurnstileToken("");
      turnstileRef.current?.reset();
      calendarRef.current?.getApi().refetchEvents();
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : "No pudimos registrar la solicitud. Inténtalo más tarde.",
      );
      setTurnstileToken("");
      turnstileRef.current?.reset();
      calendarRef.current?.getApi().refetchEvents();
    } finally {
      setIsSubmitting(false);
    }
  }

  function closeRequestDialog() {
    setSelectedSlot(null);
    setRequestState(null);
    setRequestError("");
  }

  return (
    <div className="appointments">
      <div className="appointments__intro">
        <p>
          Selecciona una hora libre para dejar tu solicitud. El horario es de
          lunes a sábado, de 8:00 am a 5:00 pm; la última cita comienza a las
          4:00 pm. Los domingos no hay atención. Todas las horas se muestran en
          hora de Ecuador.
        </p>
        <p>
          La cita queda pendiente hasta que el equipo la confirme por WhatsApp.
          No incluyas información médica en el mensaje.
        </p>
      </div>

      {calendarError && (
        <p className="appointments__error" role="alert">
          {calendarError}
          {calendarStatus === "error" && !isRequestConfigured && (
            <>
              {" "}
              Mientras tanto, puedes{" "}
              <Link href="/contacto">contactarnos directamente</Link>.
            </>
          )}
        </p>
      )}
      {calendarStatus === "loading" && (
        <p aria-live="polite" className="appointments__loading">
          Consultando disponibilidad…
        </p>
      )}

      <div
        className="appointments__calendar"
        data-disabled={calendarStatus !== "ready"}
      >
        <FullCalendar
          ref={calendarRef}
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin,
            luxonPlugin,
          ]}
          initialView="timeGridWeek"
          locale={esLocale}
          timeZone="America/Guayaquil"
          firstDay={1}
          hiddenDays={[0]}
          allDaySlot={false}
          slotMinTime="08:00:00"
          slotMaxTime="17:00:00"
          slotDuration="01:00:00"
          slotLabelInterval="01:00"
          slotLabelFormat={{ hour: "numeric", minute: "2-digit", hour12: true }}
          eventTimeFormat={{ hour: "numeric", minute: "2-digit", hour12: true }}
          height="auto"
          nowIndicator
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek",
          }}
          buttonText={{ today: "Hoy", month: "Mes", week: "Semana" }}
          events={handleEvents}
          dateClick={handleDateClick}
          eventClassNames={(info) =>
            info.event.extendedProps.status === "pending"
              ? ["appointment-event--pending"]
              : ["appointment-event--confirmed"]
          }
          eventDisplay="block"
          eventMinHeight={25}
          dayMaxEvents
        />
      </div>

      <ul aria-label="Leyenda del calendario" className="appointments-legend">
        <li>
          <span className="appointments-legend__swatch appointments-legend__swatch--free" />
          <span>
            <strong>Blanco:</strong> hora libre; puedes solicitarla.
          </span>
        </li>
        <li>
          <span className="appointments-legend__swatch appointments-legend__swatch--pending" />
          <span>
            <strong>Amarillo:</strong> solicitud recibida, en espera de respuesta.
          </span>
        </li>
        <li>
          <span className="appointments-legend__swatch appointments-legend__swatch--confirmed" />
          <span>
            <strong>Rojo:</strong> cita confirmada; el horario está ocupado.
          </span>
        </li>
      </ul>

      {selectedSlot && (
        <div className="appointment-dialog-backdrop">
          <section
            aria-labelledby="appointment-form-title"
            aria-modal="true"
            className="appointment-dialog"
            role="dialog"
          >
            <button
              aria-label="Cerrar"
              className="appointment-dialog__close"
              onClick={closeRequestDialog}
              type="button"
            >
              ×
            </button>
            <p className="eyebrow">SOLICITUD DE CITA</p>
            <h2 id="appointment-form-title">Confirma el horario que prefieres.</h2>
            <p className="appointment-dialog__slot">
              {formatSelectedDate(selectedSlot.date)} · {selectedSlot.time}–{" "}
              {`${String(Number(selectedSlot.time.slice(0, 2)) + 1).padStart(2, "0")}:00`}
              {" "} (hora de Ecuador)
            </p>
            <form onSubmit={handleRequestSubmit}>
              <label htmlFor="appointment-name">Tu nombre</label>
              <input
                autoComplete="name"
                id="appointment-name"
                maxLength={80}
                minLength={2}
                onChange={(event) => setPatientName(event.target.value)}
                required
                value={patientName}
              />
              <p className="appointment-dialog__privacy">
                Tu nombre se guarda junto a la solicitud para que el doctor
                pueda identificarla y responderte. No incluyas información médica.
              </p>
              {turnstileSiteKey && (
                <div className="appointment-dialog__verification">
                  <p>Verificación de seguridad</p>
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={turnstileSiteKey}
                    onSuccess={setTurnstileToken}
                    onExpire={() => {
                      setTurnstileToken("");
                      setRequestError("La verificación expiró. Complétala otra vez.");
                    }}
                    onError={() => {
                      setTurnstileToken("");
                      setRequestError(
                        "No pudimos completar la verificación. Recarga la página e inténtalo otra vez.",
                      );
                    }}
                    options={{
                      action: "appointment_request",
                      appearance: "interaction-only",
                      language: "es",
                      theme: "light",
                    }}
                  />
                </div>
              )}
              {requestError && (
                <p className="appointments__error" role="alert">
                  {requestError}
                </p>
              )}
              <div className="appointment-dialog__actions">
                <button
                  className="button button--dark"
                  disabled={isSubmitting || !turnstileToken}
                  type="submit"
                >
                  {isSubmitting ? "Registrando…" : "Continuar por WhatsApp"}
                </button>
                <button
                  className="appointment-dialog__cancel"
                  onClick={closeRequestDialog}
                  type="button"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {requestState && (
        <div className="appointment-dialog-backdrop">
          <section
            aria-labelledby="appointment-confirmation-title"
            aria-modal="true"
            className="appointment-dialog"
            role="dialog"
          >
            <p className="eyebrow">SOLICITUD PENDIENTE</p>
            <h2 id="appointment-confirmation-title">
              Tu horario está en espera de confirmación.
            </h2>
            <p>
              Registramos tu solicitud, pero la cita todavía no está confirmada.
              WhatsApp abrirá este mensaje listo para enviar:
            </p>
            <blockquote className="appointment-dialog__message">
              {requestState.message}
            </blockquote>
            <p>
              Pulsa <strong>Enviar</strong> en WhatsApp para avisar al doctor.
              Te responderá por ese medio. La hora seguirá pendiente hasta que
              el equipo confirme o decline la solicitud.
            </p>
            <div className="appointment-dialog__actions">
              <a
                className="button button--whatsapp"
                href={whatsappHref}
                rel="noreferrer"
                target="_blank"
              >
                Abrir WhatsApp y enviar <span aria-hidden="true">↗</span>
              </a>
              <button
                className="appointment-dialog__cancel"
                onClick={closeRequestDialog}
                type="button"
              >
                Cerrar
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
