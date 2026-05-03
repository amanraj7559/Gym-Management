import PropTypes from "prop-types";
import { Card, Typography, CardHeader, CardContent } from "@mui/material";
import {
  Timeline,
  TimelineItem,
  TimelineContent,
  TimelineConnector,
  TimelineSeparator,
  TimelineDot,
} from "@mui/lab";
import { fDateTime } from "../../../utils/formatTime";

// ----------------------------------------------------------------------

OrderItem.propTypes = {
  item: PropTypes.object,
  isLast: PropTypes.bool,
};

function OrderItem({ item, isLast }) {
  const { start, startTime, endTime, title } = item;
  return (
    <TimelineItem>
      <TimelineSeparator>
        <TimelineDot
          sx={{
            bgcolor: "primary.main",
          }}
        />
        {isLast ? null : <TimelineConnector />}
      </TimelineSeparator>
      <TimelineContent>
        <Typography variant="subtitle2">{title}</Typography>
        <Typography variant="caption" sx={{ color: "text.secondary" }}>
          {start
            ? fDateTime(Date(start))
            : `${startTime.slice(0, -3)} ${!startTime || !endTime ? "" : "-"} ${endTime.slice(0, -3)}`}
        </Typography>
      </TimelineContent>
    </TimelineItem>
  );
}

export default function AppOrderTimeline({ data }) {
  return (
    <Card
      sx={{
        "& .MuiTimelineItem-missingOppositeContent:before": {
          display: "none",
        },
      }}
    >
      <CardHeader title="Today's gym schedule" />
      <CardContent>
        <Timeline>
          {typeof data !== "undefined" &&
            data
              .sort((a, b) => a.startTime.localeCompare(b.startTime))
              .map((item, index) => (
                <OrderItem
                  key={item.title}
                  item={item}
                  isLast={index === data.length - 1}
                />
              ))}
        </Timeline>
      </CardContent>
    </Card>
  );
}
