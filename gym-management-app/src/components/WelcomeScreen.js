import { Box, Typography } from "@mui/material";
import Iconify from "./Iconify";

/** Lightweight hero for login — avoids heavy 3D (Spline) that slowed first paint. */
export default function WelcomeScreen() {
  return (
    <Box
      sx={{
        px: 5,
        pb: 6,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 280,
        borderRadius: 2,
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? "grey.900" : "grey.100",
      }}
    >
      <Box
        sx={{
          width: 120,
          height: 120,
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "primary.main",
          color: "primary.contrastText",
          mb: 3,
        }}
      >
        <Iconify icon="mdi:dumbbell" width={64} height={64} />
      </Box>
      <Typography variant="h5" gutterBottom align="center">
        Train smarter
      </Typography>
      <Typography variant="body2" color="text.secondary" align="center" sx={{ maxWidth: 320 }}>
        Manage members, trainers, and class schedules from one place.
      </Typography>
    </Box>
  );
}
