import React, { useState, useEffect } from "react";

import Axios from "axios";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Stack, Container, Typography, Box } from "@mui/material";

import Page from "../components/Page";

import NewSchedule from "./Schedule/NewSchedule";

export default function Callender() {
  const [events, setEvents] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await Axios.get(
          `${process.env.REACT_APP_API_URL}/api/schedule/`
        );
        if (cancelled || !data) return;
        setEvents(
          data.map((object) => {
            const ev = { ...object };
            if (ev.daysOfWeek && ev.daysOfWeek.length === 0) {
              delete ev.daysOfWeek;
            }
            return ev;
          })
        );
      } catch {
        /* ignore */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open]);

  const handleDateSelect = () => {
    setOpen((v) => !v);
  };

  const handleEventClick = (clickInfo) => {
    if (
      window.confirm(
        `Are you sure you want to delete the event '${clickInfo.event.title}'`
      )
    ) {
      clickInfo.event.remove();
    }
  };

  const renderEventContent = (eventInfo) => (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  );

  return (
    <Page title="Schedule | My Gym">
      <Container>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          mb={5}
        >
          <Typography variant="h4" gutterBottom>
            Gym schedule
          </Typography>
        </Stack>
        <Box className="demo-app-main">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            initialView="dayGridMonth"
            editable={false}
            selectable
            selectMirror
            dayMaxEvents
            weekends
            events={events}
            select={handleDateSelect}
            eventContent={renderEventContent}
            eventClick={handleEventClick}
          />
          <NewSchedule isOpen={open} toggle={handleDateSelect} />
        </Box>
      </Container>
    </Page>
  );
}
