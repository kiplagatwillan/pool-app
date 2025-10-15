import React, { useState, useMemo } from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Fade,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SportsBaseballIcon from "@mui/icons-material/SportsBaseball";
import StarIcon from "@mui/icons-material/Star";
import PeopleIcon from "@mui/icons-material/People";

// --- MOCK DATA ---
const mockClubs = [
  {
    id: 1,
    name: "The Rack Room",
    location: "Downtown Metropolis",
    type: "Competitive Hall",
    tables: 15,
    rating: 4.8,
    description:
      "The premier competitive hall featuring professional-grade Brunswick tables and weekly cash tournaments.",
    imageUrl:
      "https://placehold.co/400x250/0a0a0a/00bcd4?text=Competitive+Hall",
  },
  {
    id: 2,
    name: "Cue & Sip Tavern",
    location: "East Side Quarter",
    type: "Casual Bar",
    tables: 6,
    rating: 4.2,
    description:
      "A laid-back spot with craft beers, pub fare, and vintage 9-foot tables. Great for a casual night out.",
    imageUrl: "https://placehold.co/400x250/0a0a0a/e91e63?text=Casual+Bar",
  },
  {
    id: 3,
    name: "Billiards Elite",
    location: "Northern Suburbs",
    type: "Upscale Venue",
    tables: 10,
    rating: 4.9,
    description:
      "High-end, smoke-free environment perfect for corporate events and serious practice. Booking highly recommended.",
    imageUrl: "https://placehold.co/400x250/0a0a0a/ffeb3b?text=Upscale+Venue",
  },
  {
    id: 4,
    name: "The Corner Pocket",
    location: "University District",
    type: "Student Hangout",
    tables: 8,
    rating: 3.9,
    description:
      "The cheapest tables in town, always lively, and open until 2 AM. Perfect for students and night owls.",
    imageUrl: "https://placehold.co/400x250/0a0a0a/8bc34a?text=Student+Hangout",
  },
  {
    id: 5,
    name: "Champions Billiards",
    location: "Industrial Park",
    type: "Competitive Hall",
    tables: 20,
    rating: 4.7,
    description:
      "Largest pool hall in the state, focused on league play and intensive training. Home of the regional champions.",
    imageUrl: "https://placehold.co/400x250/0a0a0a/9c27b0?text=League+Focus",
  },
];

// --- CLUB CARD COMPONENT ---
// Forward ref is used to allow the MUI Fade component to attach its reference
// eslint-disable-next-line react/display-name
const ClubCard = React.forwardRef(({ club }, ref) => (
  <Card
    ref={ref}
    sx={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      bgcolor: "#1E1E1E",
      color: "white",
      borderRadius: 4,
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.4)",
      transition: "transform 0.3s, box-shadow 0.3s",
      "&:hover": {
        transform: "translateY(-5px)",
        boxShadow: "0 8px 20px rgba(11, 132, 87, 0.5)",
      },
    }}
  >
    <CardMedia
      component="img"
      height="180"
      image={club.imageUrl}
      alt={`${club.name} image`}
      sx={{ borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
    />
    <CardContent sx={{ flexGrow: 1 }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={1}
      >
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{ fontWeight: 700, color: "primary.main" }}
        >
          {club.name}
        </Typography>
        <Box
          display="flex"
          alignItems="center"
          sx={{ bgcolor: "rgba(255, 255, 255, 0.1)", borderRadius: 2, px: 1 }}
        >
          <StarIcon sx={{ fontSize: 18, color: "yellow", mr: 0.5 }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {club.rating}
          </Typography>
        </Box>
      </Box>

      <Box display="flex" gap={1} mb={2} flexWrap="wrap">
        <Chip
          icon={<LocationOnIcon />}
          label={club.location}
          size="small"
          sx={{ bgcolor: "#333", color: "white" }}
        />
        <Chip
          icon={<PeopleIcon />}
          label={club.type}
          size="small"
          sx={{ bgcolor: "primary.dark", color: "white" }}
        />
        <Chip
          icon={<SportsBaseballIcon />}
          label={`${club.tables} Tables`}
          size="small"
          sx={{ bgcolor: "#333", color: "white" }}
        />
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ color: "#ccc", mb: 2 }}
      >
        {club.description}
      </Typography>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: "auto", borderRadius: 2 }}
        onClick={() => console.log(`Navigating to ${club.name} profile...`)}
      >
        View Details
      </Button>
    </CardContent>
  </Card>
));

// --- MAIN CLUBS COMPONENT ---
export default function ClubsPage() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter clubs based on the search term (memoized for performance)
  const filteredClubs = useMemo(() => {
    if (!searchTerm) {
      return mockClubs;
    }
    const lowerCaseSearch = searchTerm.toLowerCase();
    return mockClubs.filter(
      (club) =>
        club.name.toLowerCase().includes(lowerCaseSearch) ||
        club.location.toLowerCase().includes(lowerCaseSearch) ||
        club.type.toLowerCase().includes(lowerCaseSearch)
    );
  }, [searchTerm]);

  return (
    <Box sx={{ bgcolor: "#0a0a0a", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ textAlign: "center", mb: 6, color: "white" }}>
          <Typography
            variant="h3"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 800, color: "primary.light" }}
          >
            Find Your Next Pool Haven
          </Typography>
          <Typography variant="h6" sx={{ color: "#bbb" }}>
            Explore a directory of the best billiards clubs, from casual
            hangouts to competitive arenas.
          </Typography>
        </Box>

        {/* Search Bar */}
        <Box sx={{ mb: 6, maxWidth: 600, mx: "auto" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search by name, location, or type (e.g., 'Metropolis', 'Bar')"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 4,
                color: "white",
                "& fieldset": { borderColor: "primary.main" },
                "&:hover fieldset": { borderColor: "primary.light" },
                "&.Mui-focused fieldset": {
                  borderColor: "primary.main",
                  borderWidth: "2px",
                },
                bgcolor: "#1E1E1E",
              },
              input: { py: 1.5, pl: 0.5 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "primary.main", ml: 1 }} />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Club Grid */}
        <Grid container spacing={4}>
          {filteredClubs.length > 0 ? (
            filteredClubs.map((club) => (
              <Grid item xs={12} sm={6} md={4} key={club.id}>
                {/* Fade requires the component it wraps to accept a ref */}
                <Fade in={true} timeout={1000}>
                  <ClubCard club={club} />
                </Fade>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Box
                sx={{
                  textAlign: "center",
                  color: "white",
                  py: 5,
                  border: "1px dashed #333",
                  borderRadius: 4,
                }}
              >
                <Typography variant="h5" color="text.secondary">
                  No clubs found matching "{searchTerm}".
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Try adjusting your search criteria.
                </Typography>
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
}
