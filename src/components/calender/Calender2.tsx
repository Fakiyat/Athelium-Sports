"use client";

import {
  Calendar as BigCalendar,
  dateFnsLocalizer,
  Event,
  SlotInfo,
  Views,
} from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useState } from "react";
import EventModal from "./EventModal2";

import { enUS } from "date-fns/locale/en-US";
const locales = { "en-US": enUS };

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

export interface CalendarEvent extends Event {
  title: string;
  start: Date;
  end: Date;
  color?: string;
}

const Calendar = () => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<SlotInfo | null>(null);
  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const handleAddEvent = (event: CalendarEvent) => {
    if (editingEvent) {
      // Edit mode
      setEvents((prev) => prev.map((e) => (e === editingEvent ? event : e)));
      setEditingEvent(null);
    } else {
      // New event
      setEvents((prev) => [...prev, event]);
    }
    setSelectedSlot(null);
  };

  const handleDeleteEvent = () => {
    if (editingEvent) {
      setEvents((prev) => prev.filter((e) => e !== editingEvent));
      setEditingEvent(null);
    }
  };

  const eventStyleGetter = (event: CalendarEvent) => {
    const backgroundColor = event.color || "#3B82F6";
    return {
      style: {
        backgroundColor,
        borderRadius: "5px",
        color: "#fff",
        border: "none",
        padding: "4px",
      },
    };
  };

  return (
    <div>
      <BigCalendar
        localizer={localizer}
        events={events}
        defaultView={Views.MONTH}
        views={["month", "week", "day", "agenda"]}
        selectable
        style={{
          height: "80vh",
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "10px",
        }}
        onSelectSlot={(slotInfo) => {
          setSelectedSlot(slotInfo);
          setEditingEvent(null);
        }}
        onSelectEvent={(event) => {
          setEditingEvent(event as CalendarEvent);
          setSelectedSlot(null);
        }}
        eventPropGetter={eventStyleGetter}
      />

      <EventModal
        slot={selectedSlot}
        onClose={() => {
          setSelectedSlot(null);
          setEditingEvent(null);
        }}
        onSave={handleAddEvent}
        onDelete={handleDeleteEvent}
        initialEvent={editingEvent}
      />
    </div>
  );
};

export default Calendar;
