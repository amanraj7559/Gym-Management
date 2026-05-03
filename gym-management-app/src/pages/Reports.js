import { Container, Typography, Box, Card, CardContent } from "@mui/material";
import Page from "../components/Page";

export default function Reports() {
  return (
    <Page title="Reports | My Gym">
      <Container maxWidth="md">
        <Box sx={{ pb: 3 }}>
          <Typography variant="h4">Reports</Typography>
          <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
            Export gym data and revenue summaries to CSV.
          </Typography>
        </Box>
        <Card>
          <CardContent sx={{ py: 6, textAlign: "center" }}>
            <Typography variant="h6" gutterBottom>
              Coming soon
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              CSV export for memberships, classes, and payments will be available here.
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Page>
  );
}
