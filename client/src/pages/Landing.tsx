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
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import Hero from "../components/Hero";
import { TournamentCard } from "../components/TournamentCard";
import QuoteCarousel from "../components/QuoteCarousel";
import GameTypes from "../components/GameTypes";

import Navbar from "../components/NavBar";

import RegisterModal from "../components/RegistrationModal";
import LoginModal from "../components/LoginModal";

import { motion } from "framer-motion";
import React, { useState, useRef, type RefObject } from "react";

type CombinedOffering = {
  title: string;
  desc: string;
  type: string;
  price: number;
  image: string;
};
type CartItem = CombinedOffering & { quantity: number };

type LoginData = { identifier: string; password: string };
type RegisterData = {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
};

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
    image: "/Pool  Billiards lease.jpeg",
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
      "The pinnacle event in professional pool. Bringing together 128 of the world's best players to compete for a record prize fund. Features a double-elimination bracket leading to a single-elimination final stage, promising intense 9-ball action.",
  },
  {
    name: "Mosconi Cup (Team Event)",
    location: "Orlando, USA",
    dates: "Dec 2 - Dec 5, 2025",
    prizePool: 300000,
    gameType: "9-Ball (Team)",
    registrationFee: 0,
    description:
      "An annual transatlantic nine-ball tournament contested between teams representing Europe and the United States. Known for its intense atmosphere and drama. This is an invitation-only event, recognizing the best in team strategy and performance.",
  },
  {
    name: "UK Open Pool Championship",
    location: "Telford, UK",
    dates: "May 8 - May 14, 2026",
    prizePool: 250000,
    gameType: "9-Ball",
    registrationFee: 350,
    description:
      "One of the most prestigious open tournaments on the calendar, welcoming players of all ranks. It features a unique bracket format designed to maximize competitive matches throughout the week, offering a fair chance for emerging talent.",
  },
  {
    name: "European Masters Snooker",
    location: "Nuremberg, Germany",
    dates: "Nov 20 - Nov 26, 2025",
    prizePool: 500000,
    gameType: "Snooker",
    registrationFee: 450,
    description:
      "A major ranking tournament in the world of professional snooker. Top players compete over multiple rounds of best-of-9 frames leading to a best-of-17 final. Requires high skill, finesse, and tactical endurance.",
  },
  {
    name: "Asian 9-Ball Tour Finals",
    location: "Manila, Philippines",
    dates: "Mar 10 - Mar 17, 2026",
    prizePool: 750000,
    gameType: "9-Ball",
    registrationFee: 400,
    description:
      "The culminating event of the Asian 9-Ball Tour, where top-ranked players from across Asia and the world gather. A fast-paced, high-stakes competition known for its aggressive and exciting style of play.",
  },
  {
    name: "The Predator Pro Billiard Series",
    location: "Las Vegas, USA",
    dates: "Feb 1 - Feb 7, 2026",
    prizePool: 400000,
    gameType: "10-Ball",
    registrationFee: 600,
    description:
      "A series of high-level tournaments focused on the challenging 10-Ball format. It attracts a global field and offers significant ranking points for the world tour. Known for state-of-the-art venue setups and rigorous competition.",
  },
];

export default function Landing() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(false);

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

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenLogin = () => {
    setIsRegisterModalOpen(false);
    setIsLoginModalOpen(true);
  };
  const handleOpenRegister = () => {
    setIsLoginModalOpen(false);
    setIsRegisterModalOpen(true);
  };
  const handleCloseLogin = () => setIsLoginModalOpen(false);
  const handleCloseRegister = () => setIsRegisterModalOpen(false);

  const handleLogin = async (data: LoginData) => {
    setIsAuthLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsAuthLoading(false);

    if (data.password.length < 6) {
      showToast("Login failed. Password must be 6+ characters.");
    } else {
      showToast(`Welcome back, ${data.identifier}! 👋`);
      handleCloseLogin();
    }
  };

  const handleRegister = async (data: RegisterData) => {
    setIsAuthLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsAuthLoading(false);
    if (data.password.length < 6) {
      showToast("Registration failed. Password must be 6+ characters.");
    } else {
      showToast(
        `Registration successful for ${data.username}! Check your email. 📧`
      );
      handleCloseRegister();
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
      <Navbar
        onScrollToGameTypes={() => scrollToSection(gameTypesRef)}
        onScrollToProducts={() => scrollToSection(productsRef)}
        onScrollToTournaments={() => scrollToSection(tournamentsRef)}
        onScrollToClubs={() => scrollToSection(clubsRef)}
        onLoginClick={handleOpenLogin}
        onRegisterClick={handleOpenRegister}
      />

      <LoginModal
        open={isLoginModalOpen}
        onClose={handleCloseLogin}
        onLogin={handleLogin}
        isLoading={isAuthLoading}
        onSwitchToRegister={handleOpenRegister}
        showToast={showToast}
      />
      <RegisterModal
        open={isRegisterModalOpen}
        onClose={handleCloseRegister}
        onRegister={handleRegister}
        isLoading={isAuthLoading}
        onSwitchToLogin={handleOpenLogin}
        showToast={showToast}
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
                bgcolor: "primary.main",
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
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              backgroundImage: "url(/about-image.jpeg)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              zIndex: 0,
              filter: "brightness(0.8)",
              "@keyframes approachScreen": {
                "0%": { transform: "scale(0.7)", opacity: 0.7 },
                "50%": { transform: "scale(1)", opacity: 1 },
                "100%": { transform: "scale(1.3)", opacity: 0.9 },
              },
              animation: "approachScreen 20s ease-in-out infinite alternate",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.7)",
              zIndex: 1,
            }}
          />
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
                    Pool isn’t just a game — it’s a reflection of life itself.
                    Every shot is a choice, every ball potted a step closer to
                    victory, and every miss a reminder that focus, patience, and
                    composure shape our outcomes. Luck may tip the balance, but
                    true mastery lies in awareness, precision, and the courage
                    to keep aiming even when the odds seem uncertain.
                    <br />
                    <br />
                    At our tables, we celebrate more than just competition — we
                    celebrate growth, strategy, and connection. Pool teaches
                    mental toughness, emotional control, and the art of staying
                    calm when the pressure rises and the crowd stirs. Here,
                    every match tells a story — of triumph, resilience, and the
                    relentless pursuit of the perfect shot.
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
                    "&:hover": { boxShadow: "0 6px 16px rgba(11,132,87,0.6)" },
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
          sx={{ py: { xs: 6, md: 10 }, backgroundColor: "#101010" }}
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

        <Box ref={clubsRef} sx={{ py: { xs: 6, md: 10 }, bgcolor: "#141414" }}>
          <Container maxWidth="lg" sx={{ textAlign: "center" }}>
            <Typography
              variant="h4"
              textAlign="center"
              color="primary.main"
              sx={{ mb: 4, fontWeight: 700 }}
            >
              Discover Local Billiards Clubs 🎱
            </Typography>
            <Typography variant="h6" color="#ccc" sx={{ mb: 4 }}>
              Your home base for practice, league play, and community.
            </Typography>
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
              Explore Club Directory
            </Button>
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
                <Typography
                  variant="h6"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 1 }}
                >
                  Poolly
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)" }}
                >
                  Premium gear and community for pool enthusiasts around the
                  world.
                </Typography>
              </Grid>
              <Grid item xs={6} md={4}>
                <Typography
                  variant="h6"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 1 }}
                >
                  Quick Links
                </Typography>
                {["About Us", "Our Services", "Contact", "Clubs"].map(
                  (link) => (
                    <Typography key={link} variant="body2" sx={{ mb: 0.5 }}>
                      {link}
                    </Typography>
                  )
                )}
              </Grid>
              <Grid item xs={6} md={4}>
                <Typography
                  variant="h6"
                  sx={{ color: "primary.main", fontWeight: 700, mb: 1 }}
                >
                  Newsletter
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "rgba(255,255,255,0.7)", mb: 2 }}
                >
                  Subscribe for pool updates & tournaments.
                </Typography>
                <Box sx={{ mt: 2, display: "flex" }}>
                  <TextField
                    type="email"
                    placeholder="Your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    variant="filled"
                    size="small"
                    sx={{
                      flex: 1,
                      "& .MuiFilledInput-root": {
                        padding: 0,
                        borderRadius: "8px 0 0 8px",
                        backgroundColor: "#333",
                        color: "#fff",
                        height: 48,
                        "&:before": { borderBottom: "none" },
                        "&:after": { borderBottom: "none" },
                        "&:hover:not(.Mui-disabled):before": {
                          borderBottom: "none",
                        },
                      },
                      "& input": {
                        padding: "12px",
                        height: 24,
                      },
                    }}
                    inputProps={{ style: { color: "white" } }}
                  />
                  <Button
                    variant="contained"
                    onClick={handleNewsletterSubscribe}
                    sx={{
                      backgroundColor: "primary.main",
                      color: "#fff",
                      fontWeight: 600,
                      borderRadius: "0 8px 8px 0",
                      padding: "12px 20px",
                      height: 48,
                      "&:hover": { backgroundColor: "#0a6a46" },
                    }}
                  >
                    Send
                  </Button>
                </Box>
              </Grid>
            </Grid>
            <Divider sx={{ my: 4, bgcolor: "rgba(255,255,255,0.1)" }} />
            <Typography
              textAlign="center"
              variant="body2"
              sx={{ color: "rgba(255,255,255,0.6)" }}
            >
              © {new Date().getFullYear()} Poolly. All rights reserved.
            </Typography>
          </Container>
        </Box>
      </Box>
    </Box>
  );
}
