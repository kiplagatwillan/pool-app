// JSX runtime handles React import
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
} from "@mui/material";

type Props = {
  name: string;
  price?: number;
  image?: string;
};

export default function ProductCard({ name, price, image }: Props) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        bgcolor: "background.paper",
        color: "text.primary",
        overflow: "hidden",
        boxShadow: 3,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        // MANDATORY for uniform height: ensure the card fills the grid item
        height: "100%",
        display: "flex",
        flexDirection: "column",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={image || "https://via.placeholder.com/400x240"}
        alt={name}
        sx={{
          objectFit: "cover",
          transition: "transform 0.4s ease",
          "&:hover": {
            transform: "scale(1.05)",
          },
        }}
      />
      <CardContent sx={{ textAlign: "center", p: 2, flexGrow: 1 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {name}
        </Typography>
        {price !== undefined && (
          <Typography
            variant="body1"
            color="secondary.main"
            fontWeight={600}
            sx={{ mb: 1 }}
          >
            ${price.toFixed(2)}
          </Typography>
        )}
      </CardContent>

      <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
        <Button
          size="medium"
          variant="outlined"
          color="primary"
          sx={{
            borderRadius: "12px",
            fontWeight: 600,
            textTransform: "none",
            px: 2.5,
          }}
        >
          Add to Cart
        </Button>
        <Button
          size="medium"
          sx={{
            fontWeight: 600,
            textTransform: "none",
            color: "primary.main",
          }}
        >
          View
        </Button>
      </CardActions>
    </Card>
  );
}
