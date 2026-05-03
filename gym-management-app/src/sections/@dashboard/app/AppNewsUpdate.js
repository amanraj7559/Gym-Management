import PropTypes from "prop-types";
import { formatDistanceToNow } from "date-fns";
// material
import {
  Box,
  Stack,
  Card,
  Typography,
  CardHeader,
} from "@mui/material";
//
import Scrollbar from "../../../components/Scrollbar";

// ----------------------------------------------------------------------

NewsItem.propTypes = {
  value: PropTypes.object.isRequired,
};

function NewsItem({ value }) {
  const { avatar, title, description, createdAt } = value;

  return (
    <Stack direction="row" alignItems="center" spacing={2}>
      <Box
        component="img"
        alt={title}
        src={avatar}
        sx={{ width: 48, height: 48, borderRadius: 1.5 }}
      />
      <Box sx={{ minWidth: 240 }}>
        <Typography variant="subtitle2" noWrap>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }} noWrap>
          {description}
        </Typography>
      </Box>
      <Typography
        variant="caption"
        sx={{
          p: 3,
          flexShrink: 0,
          color: "text.secondary",
          textAlign: "right",
        }}
      >
        {createdAt &&
          formatDistanceToNow(new Date(createdAt), { addSuffix: true })}
      </Typography>
    </Stack>
  );
}

export default function AppNewsUpdate({ data }) {
  return (
    <Card>
      <CardHeader title="Notifications" />

      <Scrollbar>
        <Stack spacing={3} sx={{ p: 3, pr: 0 }}>
          {typeof data !== "undefined" &&
            data
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .map((item) => (
                <NewsItem key={item._id || `${item.title}-${item.createdAt}`} value={item} />
              ))}
        </Stack>
      </Scrollbar>
    </Card>
  );
}
