import {
  Container,
  Box,
  Grid,
  Typography,
  Button,
  Divider,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Collapse,
  IconButton,
  TextField,
  Chip,
  CircularProgress,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

import Navbar from "../components/NavBar";
import Hero from "../components/Hero";
import { TournamentCard } from "../components/TournamentCard";
import QuoteCarousel from "../components/QuoteCarousel";
import GameTypes from "../components/GameTypes";

import RegistrationModal from "../components/RegistrationModal";
import LoginModal from "../components/LoginModal";

import SearchIcon from "@mui/icons-material/Search";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SportsBaseballIcon from "@mui/icons-material/SportsBaseball";
import StarIcon from "@mui/icons-material/Star";
import PeopleIcon from "@mui/icons-material/People";

import { motion } from "framer-motion";
import React, { useState, useRef, type RefObject, useMemo } from "react";

interface Club {
  id: number;
  name: string;
  location: string;
  type: string;
  tables: number;
  rating: number;
  description: string;
  imageUrl: string;
}
type CombinedOffering = {
  title: string;
  desc: string;
  type: string;
  price: number;
  image: string;
};
type CartItem = CombinedOffering & { quantity: number };

const combinedOfferings: CombinedOffering[] = [
  {
    title: "Professional Pool Table",
    desc: "Top-tier tables trusted by champions. Suitable for clubs and serious players.",
    type: "Product",
    price: 2499.99,
    image: "/proffessonal-pool-table.jpg",
  },
  {
    title: "Carbon Cue Stick",
    desc: "Lightweight and precise for competitive play.",
    type: "Product",
    price: 149.99,
    image: "/carborn-cue-stick.jpg",
  },
  {
    title: "Billiards Table Lease",
    desc: "Flexible and affordable rates for clubs, events, and businesses. Setup and maintenance included.",
    type: "Product",
    price: 299.99,
    image: "/Pool Billiards lease.jpeg",
  },
  {
    title: "iPool Projector System",
    desc: "Cutting-edge tracking and projection system for precision training and analysis.",
    type: "Product",
    price: 899.99,
    image: "/projector-lights.jpeg",
  },
  {
    title: "Chalk Pack & Accessories",
    desc: "High-quality chalk, gloves, and maintenance gear for smooth gameplay.",
    type: "Product",
    price: 4.99,
    image: "/8-ball-image.jpg",
  },
  {
    title: "Gloves & Handwear",
    desc: "Ensure a smooth, consistent stroke every time.",
    type: "Product",
    price: 12.99,
    image: "/pool-gloves.jpg",
  },
];

const highValueTournaments = [
  {
    name: "World Pool Championship",
    location: "Jeddah, Saudi Arabia",
    dates: "Jan 15 - Jan 22, 2026",
    prizePool: 1250000,
    gameType: "9-Ball",
    registrationFee: 500,
    description:
      "The pinnacle event in professional pool. Bringing together 128 of the world's best players to compete for a record prize fund.",
  },
  {
    name: "Mosconi Cup (Team Event)",
    location: "Orlando, USA",
    dates: "Dec 2 - Dec 5, 2025",
    prizePool: 300000,
    gameType: "9-Ball (Team)",
    registrationFee: 0,
    description:
      "An annual transatlantic nine-ball tournament contested between teams representing Europe and the United States.",
  },
  {
    name: "UK Open Pool Championship",
    location: "Telford, UK",
    dates: "May 8 - May 14, 2026",
    prizePool: 250000,
    gameType: "9-Ball",
    registrationFee: 350,
    description:
      "One of the most prestigious open tournaments on the calendar, welcoming players of all ranks.",
  },
  {
    name: "European Masters Snooker",
    location: "Nuremberg, Germany",
    dates: "Nov 20 - Nov 26, 2025",
    prizePool: 500000,
    gameType: "Snooker",
    registrationFee: 450,
    description:
      "A major ranking tournament in the world of professional snooker.",
  },
  {
    name: "Asian 9-Ball Tour Finals",
    location: "Manila, Philippines",
    dates: "Mar 10 - Mar 17, 2026",
    prizePool: 750000,
    gameType: "9-Ball",
    registrationFee: 400,
    description:
      "The culminating event of the Asian 9-Ball Tour, where top-ranked players from across Asia and the world gather.",
  },
  {
    name: "The Predator Pro Billiard Series",
    location: "Las Vegas, USA",
    dates: "Feb 1 - Feb 7, 2026",
    prizePool: 400000,
    gameType: "10-Ball",
    registrationFee: 600,
    description:
      "A series of high-level tournaments focused on the challenging 10-Ball format.",
  },
];

const mockClubs: Club[] = [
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
    name: "The Corner Pocket (NYC)",
    location: "New York City, USA",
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
    location: "London, UK",
    type: "Competitive Hall",
    tables: 20,
    rating: 4.7,
    description:
      "Largest pool hall in the state, focused on league play and intensive training. Home of the regional champions.",
    imageUrl: "https://placehold.co/400x250/0a0a0a/9c27b0?text=League+Focus",
  },
];

const ClubCard: React.FC<{ club: Club }> = ({ club }) => (
  <Card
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
          variant="h6"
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
          <StarIcon sx={{ fontSize: 16, color: "yellow", mr: 0.5 }} />
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {club.rating}
          </Typography>
        </Box>
      </Box>

      <Box display="flex" gap={1} mb={2} flexWrap="wrap">
        <Chip
          icon={<LocationOnIcon sx={{ fontSize: 14 }} />}
          label={club.location.split(",")[0].trim()}
          size="small"
          sx={{ bgcolor: "#333", color: "white" }}
        />
        <Chip
          icon={<PeopleIcon sx={{ fontSize: 14 }} />}
          label={club.type}
          size="small"
          sx={{ bgcolor: "primary.dark", color: "white" }}
        />
        <Chip
          icon={<SportsBaseballIcon sx={{ fontSize: 14 }} />}
          label={`${club.tables} Tables`}
          size="small"
          sx={{ bgcolor: "#333", color: "white" }}
        />
      </Box>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ color: "#ccc", mb: 2, height: "3.5em", overflow: "hidden" }}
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
);

const LoadingSpinner: React.FC = () => (
  <Box
    sx={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      bgcolor: "rgba(0, 0, 0, 0.7)",
      zIndex: 2000,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <CircularProgress size={60} sx={{ color: "primary.main", mb: 2 }} />
    <Typography variant="h6" color="white">
      Processing...
    </Typography>
  </Box>
);

export default function Landing() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);

  const gameTypesRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const clubsRef = useRef<HTMLDivElement>(null);
  const tournamentsRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      const navbarHeight = 64;
      const yOffset = -navbarHeight;
      const y =
        ref.current.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const clubTypes = useMemo(() => {
    const types = new Set<string>();
    mockClubs.forEach((club) => types.add(club.type));
    return Array.from(types);
  }, []);

  const filteredClubs = useMemo(() => {
    let results = mockClubs;

    const lowerCaseSearch = searchTerm.toLowerCase();

    if (searchTerm) {
      results = results.filter(
        (club) =>
          club.name.toLowerCase().includes(lowerCaseSearch) ||
          club.location.toLowerCase().includes(lowerCaseSearch) ||
          club.type.toLowerCase().includes(lowerCaseSearch)
      );
    }

    if (selectedType) {
      results = results.filter((club) => club.type === selectedType);
    }

    const isAnyFilterApplied = searchTerm || selectedType;

    if (isAnyFilterApplied) {
      return results;
    } else {
      return results.slice(0, 3);
    }
  }, [searchTerm, selectedType]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRegister = async (data: any) => {
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      if (data.email.includes("fail")) {
        showToast("❌ Registration failed. Email is already in use.");
      } else {
        showToast("✅ Registration successful! Welcome to Poolly.");
        setIsRegisterOpen(false);
      }
    } catch (error) {
      showToast("❌ Network error during registration. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = async (data: {
    identifier: string;
    password: string;
  }) => {
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (data.password === "wrong") {
        showToast("🔒 Login failed. Incorrect credentials.");
      } else {
        showToast("🚀 Login successful! Redirecting...");
        setIsLoginOpen(false);
      }
    } catch (error) {
      showToast("❌ Network error during login. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (offering: CombinedOffering) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.title === offering.title
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.title === offering.title
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...offering, quantity: 1 }];
    });
    showToast(`${offering.title} added to cart! 🛒`);
  };

  const handleRemoveFromCart = (title: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.title === title);
      if (existingItem) {
        if (existingItem.quantity > 1) {
          showToast(`Removed one ${title}.`);
          return prevCart.map((item) =>
            item.title === title
              ? { ...item, quantity: item.quantity - 1 }
              : item
          );
        } else {
          showToast(`${title} removed from cart.`);
          return prevCart.filter((item) => item.title !== title);
        }
      }
      return prevCart;
    });
  };

  const handleViewCartClick = () => {
    if (cart.length > 0) {
      setIsCartVisible(true);
      showToast("Cart summary visible! 👀");
    } else {
      setIsCartVisible(false);
      showToast("Your cart is empty. 😔");
    }
  };

  const handleNewsletterSubscribe = () => {
    if (
      newsletterEmail &&
      newsletterEmail.includes("@") &&
      newsletterEmail.includes(".")
    ) {
      showToast(
        `Thank you for subscribing! Check your inbox, ${newsletterEmail}. 📧`
      );
      setNewsletterEmail("");
    } else {
      showToast("Please enter a valid email address.");
    }
  };

  const renderOfferingCard = (offering: CombinedOffering, index: number) => (
    <motion.div
      key={index}
      whileHover={{
        scale: 1.03,
        boxShadow: "0 10px 40px rgba(11,132,87,0.8)",
      }}
      transition={{ type: "spring", stiffness: 200 }}
      style={{ height: "100%" }}
    >
      <Card
        sx={{
          backgroundColor: "#202020",
          color: "#fff",
          borderRadius: "1rem",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
          transition: "0.3s",
        }}
      >
        <Box sx={{ overflow: "hidden" }}>
          <CardMedia
            component="img"
            image={offering.image}
            height="170"
            alt={offering.title}
            sx={{
              objectFit: "cover",
              filter: "brightness(0.9)",
              transition: "transform 0.4s ease",
              "&:hover": { transform: "scale(1.05)" },
            }}
          />
        </Box>

        <CardContent
          sx={{
            flexGrow: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="h6" fontWeight={700} gutterBottom>
            {offering.title}
          </Typography>

          <Typography
            variant="body2"
            sx={{ color: "#b3b3b3", flexGrow: 1, mb: 2 }}
          >
            {offering.desc}
          </Typography>

          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            sx={{ mt: "auto" }}
          >
            <Typography
              variant="body2"
              sx={{ color: "primary.main", fontWeight: 600 }}
            >
              ${offering.price?.toFixed(2)}
            </Typography>

            <Stack direction="row" spacing={1}>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                sx={{
                  borderRadius: "2rem",
                  px: 2.5,
                  textTransform: "none",
                  fontWeight: 600,
                  borderColor: "#0b8457",
                  color: "#0b8457",
                  "&:hover": { backgroundColor: "rgba(11,132,87,0.1)" },
                }}
                onClick={handleViewCartClick}
              >
                View
              </Button>
              <Button
                variant="contained"
                color="primary"
                size="small"
                sx={{
                  borderRadius: "2rem",
                  px: 2.5,
                  textTransform: "none",
                  fontWeight: 600,
                  boxShadow: "0 4px 10px rgba(11,132,87,0.4)",
                }}
                onClick={() => handleAddToCart(offering)}
              >
                Add to Cart
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <Box
      sx={{
        background:
          "radial-gradient(circle at top right, rgba(11,132,87,0.15), transparent 60%), linear-gradient(180deg, #0b0b0b, #141414)",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      {isLoading && <LoadingSpinner />}

      <LoginModal
        open={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLogin={handleLogin}
        isLoading={isLoading}
      />
      <RegistrationModal
        open={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onRegister={handleRegister}
        isLoading={isLoading}
      />

      <Navbar
        onScrollToGameTypes={() => scrollToSection(gameTypesRef)}
        onScrollToProducts={() => scrollToSection(productsRef)}
        onScrollToTournaments={() => scrollToSection(tournamentsRef)}
        onScrollToClubs={() => scrollToSection(clubsRef)}
        onLoginClick={() => setIsLoginOpen(true)}
        onRegisterClick={() => setIsRegisterOpen(true)}
      />

      <Box sx={{ pt: 8 }}>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            style={{
              position: "fixed",
              bottom: 20,
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 1000,
            }}
          >
            <Box
              sx={{
                bgcolor:
                  toastMessage.startsWith("✅") || toastMessage.startsWith("🚀")
                    ? "#4caf50"
                    : toastMessage.startsWith("❌") ||
                      toastMessage.startsWith("🔒")
                    ? "#f44336"
                    : "primary.main",
                color: "white",
                p: 2,
                borderRadius: 2,
                boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
                fontWeight: 600,
              }}
            >
              {toastMessage}
            </Box>
          </motion.div>
        )}

        <Hero
          onPlayNowClick={() => scrollToSection(gameTypesRef)}
          onJoinTournamentClick={() => scrollToSection(tournamentsRef)}
        />

        <Box
          sx={{
            py: { xs: 6, md: 10 },
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
            <Grid container spacing={6} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography
                  variant="h2"
                  fontWeight={700}
                  gutterBottom
                  color="primary.main"
                  sx={{ mb: 4 }}
                >
                  The Mindset of a Champion
                </Typography>
                <Box
                  sx={{
                    mb: 4,
                    p: 3,
                    borderRadius: 2,
                    bgcolor: "rgba(32, 32, 32, 0.8)",
                    borderLeft: "6px solid",
                    borderColor: "primary.main",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.6)",
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 500,
                      fontSize: { xs: "1rem", md: "1.1rem" },
                      fontStyle: "italic",
                      lineHeight: 1.8,
                    }}
                  >
                    Pool isn’t just a game — it’s a reflection of life itself...
                    Here, every match tells a story — of triumph, resilience,
                    and the relentless pursuit of the perfect shot.
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  sx={{
                    borderRadius: "2rem",
                    px: 5,
                    py: 1.2,
                    fontWeight: 600,
                    boxShadow: "0 4px 12px rgba(11,132,87,0.4)",
                  }}
                >
                  View Gear
                </Button>
              </Grid>
            </Grid>
          </Container>
        </Box>

        <Box
          ref={gameTypesRef}
          sx={{ py: { xs: 4, md: 8 }, backgroundColor: "#101010" }}
        >
          <GameTypes />
        </Box>

        <Box
          ref={productsRef}
          sx={{ py: { xs: 6, md: 10 }, backgroundColor: "#101010" }}
        >
          <Container maxWidth="lg">
            <Typography
              variant="h4"
              textAlign="center"
              gutterBottom
              color="primary.main"
              sx={{ fontWeight: 700 }}
            >
              Our Products & Offerings (Equipment)
            </Typography>
            <Divider
              sx={{
                bgcolor: "primary.main",
                width: 120,
                mx: "auto",
                mb: 6,
                height: 4,
                borderRadius: 2,
              }}
            />

            {cart.length > 0 && (
              <Box textAlign="center" mb={4}>
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  onClick={() => setIsCartVisible(!isCartVisible)}
                  sx={{
                    borderRadius: "2rem",
                    px: 5,
                    fontWeight: 600,
                    bgcolor: "#5a5a5a",
                    "&:hover": { bgcolor: "#7a7a7a" },
                  }}
                >
                  {isCartVisible
                    ? "Hide Cart"
                    : `View Cart (${cart.reduce(
                        (sum, item) => sum + item.quantity,
                        0
                      )} Items)`}
                </Button>
              </Box>
            )}

            <Grid container spacing={4} alignItems="stretch">
              {combinedOfferings.map((offering, i) => (
                <Grid item xs={12} sm={6} md={4} key={i}>
                  {renderOfferingCard(offering, i)}
                </Grid>
              ))}
            </Grid>

            <Collapse in={isCartVisible}>
              <Box
                sx={{
                  bgcolor: "#202020",
                  p: 3,
                  mt: 6,
                  borderRadius: "1rem",
                  border: "1px solid #0b8457",
                }}
              >
                <Typography variant="h5" color="primary.main" mb={2}>
                  Your Cart 🛒
                </Typography>
                <Stack spacing={1}>
                  {cart.map((item, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderBottom: "1px dotted #333",
                        py: 1,
                      }}
                    >
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleRemoveFromCart(item.title)}
                          sx={{
                            mr: 1,
                            color: "#f44336",
                            "&:hover": { bgcolor: "rgba(244, 67, 54, 0.1)" },
                          }}
                        >
                          <DeleteIcon sx={{ fontSize: 18 }} />
                        </IconButton>
                        <Typography variant="body1">
                          {item.title} (x{item.quantity})
                        </Typography>
                      </Box>
                      <Typography variant="body1" fontWeight={700}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
                <Divider sx={{ my: 2, bgcolor: "primary.main" }} />
                <Typography variant="h6" textAlign="right">
                  Total: $
                  {cart
                    .reduce((sum, item) => sum + item.price * item.quantity, 0)
                    .toFixed(2)}
                </Typography>
                <Button
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2 }}
                >
                  Proceed to Checkout
                </Button>
              </Box>
            </Collapse>
          </Container>
        </Box>

        <Box ref={tournamentsRef} sx={{ py: { xs: 6, md: 10 } }}>
          <Container maxWidth="lg">
            <Typography
              variant="h4"
              textAlign="center"
              color="primary.main"
              sx={{ mb: 4, fontWeight: 700 }}
            >
              Upcoming Global Tournaments
            </Typography>
            <Grid container spacing={3} alignItems="stretch">
              {highValueTournaments.map((t, i) => (
                <Grid item xs={12} sm={6} lg={4} key={i}>
                  <TournamentCard {...t} />
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        <Box ref={clubsRef} sx={{ py: { xs: 6, md: 10 }, bgcolor: "#141414" }}>
          <Container maxWidth="lg">
            <Typography
              variant="h4"
              textAlign="center"
              color="primary.main"
              sx={{ mb: 4, fontWeight: 700 }}
            >
              Discover Local Billiards Clubs 🎱
            </Typography>
            <Typography
              variant="h6"
              color="#ccc"
              sx={{ mb: 4, textAlign: "center" }}
            >
              Your home base for practice, league play, and community.
            </Typography>

            <Box mb={3} sx={{ maxWidth: 600, mx: "auto" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search clubs by name, location, or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <SearchIcon sx={{ color: "primary.main", mr: 1 }} />
                  ),
                  sx: {
                    borderRadius: 8,
                    bgcolor: "#202020",
                    color: "white",
                    "& fieldset": { borderColor: "primary.main" },
                    "&:hover fieldset": { borderColor: "primary.light" },
                    "&.Mui-focused fieldset": {
                      borderColor: "primary.main",
                      borderWidth: "2px",
                    },
                    "& input": { color: "white" },
                  },
                }}
              />
            </Box>

            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              mb={4}
              flexWrap="wrap"
            >
              <Chip
                label="All Types"
                onClick={() => setSelectedType(null)}
                color={selectedType === null ? "primary" : "default"}
                variant={selectedType === null ? "filled" : "outlined"}
                sx={{
                  color: selectedType === null ? "black" : "white",
                  borderColor: "primary.main",
                }}
              />
              {clubTypes.map((type) => (
                <Chip
                  key={type}
                  label={type}
                  onClick={() => setSelectedType(type)}
                  color={selectedType === type ? "primary" : "default"}
                  variant={selectedType === type ? "filled" : "outlined"}
                  sx={{
                    color: selectedType === type ? "black" : "white",
                    borderColor: "primary.main",
                  }}
                />
              ))}
            </Stack>

            <Grid container spacing={4} alignItems="stretch">
              {filteredClubs.length === 0 ? (
                <Grid item xs={12}>
                  <Typography
                    textAlign="center"
                    variant="h6"
                    color="#ccc"
                    mt={4}
                    p={3}
                    sx={{ border: "1px dashed #444", borderRadius: 2 }}
                  >
                    😔 No clubs matched your criteria. Try a different search or
                    filter!
                  </Typography>
                </Grid>
              ) : (
                filteredClubs.map((club) => (
                  <Grid item xs={12} sm={6} md={4} key={club.id}>
                    <ClubCard club={club} />
                  </Grid>
                ))
              )}
            </Grid>

            <Box textAlign="center" mt={6}>
              {(searchTerm || selectedType) && (
                <Typography variant="body2" color="#aaa" mb={2}>
                  Showing **{filteredClubs.length}** matching club(s).
                </Typography>
              )}
              <Button
                variant="contained"
                color="primary"
                size="large"
                sx={{
                  borderRadius: "2rem",
                  px: 5,
                  py: 1.2,
                  fontWeight: 600,
                  boxShadow: "0 4px 12px rgba(11,132,87,0.4)",
                }}
                onClick={() => console.log("Navigate to /clubs page")}
              >
                Explore Full Club Directory
              </Button>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
          <Typography
            variant="h4"
            color="primary.main"
            sx={{ mb: 4, fontWeight: 700, textAlign: "center" }}
          >
            Words From the Masters
          </Typography>
          <QuoteCarousel />
        </Container>

        <Box sx={{ bgcolor: "#000", color: "#fff", py: 8 }}>
          <Container maxWidth="lg">
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" color="primary.main" gutterBottom>
                  Poolly
                </Typography>
                <Typography variant="body2" color="#ccc">
                  Your premium resource for competitive billiards, gear, and
                  club discovery.
                </Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography variant="subtitle1" fontWeight={700} mb={1}>
                  Quick Links
                </Typography>
                <Stack spacing={0.5}></Stack>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography variant="subtitle1" fontWeight={700} mb={1}>
                  Support
                </Typography>
                <Stack spacing={0.5}></Stack>
              </Grid>
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle1" fontWeight={700} mb={1}>
                  Newsletter
                </Typography>
                <Typography variant="body2" color="#ccc" mb={2}>
                  Stay updated with the latest tournaments and exclusive gear.
                </Typography>
                <Stack direction="row" spacing={1}>
                  <TextField
                    size="small"
                    placeholder="Enter your email"
                    variant="filled"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    sx={{
                      input: { color: "white" },
                      "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
                    }}
                  />
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={handleNewsletterSubscribe}
                  >
                    Subscribe
                  </Button>
                </Stack>
              </Grid>
            </Grid>
            <Divider sx={{ my: 4, bgcolor: "#333" }} />
            <Typography variant="body2" textAlign="center" color="#777">
              © {new Date().getFullYear()} Poolly Inc. All rights reserved.
            </Typography>
          </Container>
        </Box>
      </Box>
    </Box>
  );
}
