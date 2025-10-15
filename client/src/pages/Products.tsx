// JSX runtime handles React import
import { Container, Typography } from "@mui/material";

export default function Products() {
  return (
    <Container sx={{ py: 6 }}>
      <Typography variant="h2">Equipment Store</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 2 }}>
        Browse gear. (This page will fetch /api/products when backend is ready)
      </Typography>
    </Container>
  );
}
