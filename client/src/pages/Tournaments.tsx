// JSX runtime handles React import
import { Container, Typography } from "@mui/material";

export default function Tournaments() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h2">Tournaments</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
        Upcoming events and registrations.
      </Typography>
    </Container>
  );
}
