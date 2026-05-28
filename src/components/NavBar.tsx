import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Container,
  useScrollTrigger,
  alpha,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS } from "../theme";

export interface NavbarProps {
  onScrollToGameTypes: () => void;
  onScrollToProducts: () => void;
  onScrollToTournaments: () => void;
  onScrollToClubs: () => void;
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

interface NavLink {
  label: string;
  onClick: () => void;
}

// Pool ball SVG logo mark
const PoolLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="15" fill={COLORS.green} />
    <circle cx="16" cy="16" r="15" stroke={COLORS.gold} strokeWidth="1" strokeOpacity="0.6" />
    {/* stripe */}
    <rect x="1" y="11" width="30" height="10" fill="#0a0d0b" opacity="0.55" />
    {/* 8 */}
    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
      fontSize="13" fontWeight="800" fontFamily="DM Sans, sans-serif" fill="#fff">
      8
    </text>
    {/* glare */}
    <ellipse cx="11" cy="10" rx="3.5" ry="2" fill="white" opacity="0.18" />
  </svg>
);

const Navbar: React.FC<NavbarProps> = ({
  onScrollToGameTypes,
  onScrollToProducts,
  onScrollToTournaments,
  onScrollToClubs,
  onLoginClick,
  onRegisterClick,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 40 });

  const navLinks: NavLink[] = [
    { label: "Home",        onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { label: "Game Types",  onClick: onScrollToGameTypes },
    { label: "Tournaments", onClick: onScrollToTournaments },
    { label: "Clubs",       onClick: onScrollToClubs },
    { label: "Equipment",   onClick: onScrollToProducts },
  ];

  const handleNavClick = (link: NavLink) => {
    setActiveLink(link.label);
    link.onClick();
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          transition: "all 0.3s ease",
          borderBottom: scrolled
            ? `1px solid ${alpha(COLORS.green, 0.2)}`
            : "1px solid transparent",
          boxShadow: scrolled
            ? `0 4px 32px rgba(0,0,0,0.6), 0 1px 0 ${alpha(COLORS.green, 0.15)}`
            : "none",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              height: { xs: 64, md: 72 },
              gap: 1,
            }}
          >
            {/* ── Logo ─────────────────────────────────────────────────── */}
            <Box
              component="a"
              href="/"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                textDecoration: "none",
                mr: { xs: 0, md: 4 },
                flexShrink: 0,
              }}
            >
              <motion.div whileHover={{ rotate: [0, -8, 8, 0] }} transition={{ duration: 0.5 }}>
                <PoolLogo />
              </motion.div>
              <Box>
                <Typography
                  sx={{
                    fontFamily:    "'Cormorant Garamond', serif",
                    fontWeight:    700,
                    fontSize:      "1.45rem",
                    letterSpacing: "0.04em",
                    color:         COLORS.textPrimary,
                    lineHeight:    1,
                    display:       { xs: "none", sm: "block" },
                  }}
                >
                  POOLLY
                </Typography>
                <Typography
                  sx={{
                    fontSize:      "0.58rem",
                    letterSpacing: "0.22em",
                    color:         COLORS.gold,
                    fontWeight:    600,
                    textTransform: "uppercase",
                    lineHeight:    1,
                    display:       { xs: "none", sm: "block" },
                  }}
                >
                  Play · Compete · Win
                </Typography>
              </Box>
            </Box>

            {/* ── Desktop nav links ─────────────────────────────────────── */}
            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 0.5,
              }}
            >
              {navLinks.map((link) => {
                const isActive = activeLink === link.label;
                return (
                  <Box key={link.label} sx={{ position: "relative" }}>
                    <Button
                      onClick={() => handleNavClick(link)}
                      sx={{
                        color:      isActive ? COLORS.textPrimary : COLORS.textSecondary,
                        fontWeight: isActive ? 600 : 400,
                        fontSize:   "0.875rem",
                        px:         2,
                        py:         1,
                        borderRadius: "8px",
                        "&:hover": {
                          color:           COLORS.textPrimary,
                          backgroundColor: alpha(COLORS.green, 0.08),
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      {link.label}
                    </Button>
                    {/* Active underline */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          layoutId="activeUnderline"
                          initial={{ opacity: 0, scaleX: 0 }}
                          animate={{ opacity: 1, scaleX: 1 }}
                          exit={{ opacity: 0, scaleX: 0 }}
                          style={{
                            position:        "absolute",
                            bottom:          2,
                            left:            "50%",
                            transform:       "translateX(-50%)",
                            width:           "60%",
                            height:          2,
                            background:      `linear-gradient(90deg, ${COLORS.green}, ${COLORS.gold})`,
                            borderRadius:    2,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  </Box>
                );
              })}
            </Box>

            {/* ── Desktop auth buttons ──────────────────────────────────── */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                gap: 1.5,
                ml: 2,
              }}
            >
              <Button
                onClick={onLoginClick}
                variant="outlined"
                color="primary"
                size="small"
                sx={{ px: 2.5, py: 0.9, fontSize: "0.85rem" }}
              >
                Sign In
              </Button>
              <Button
                onClick={onRegisterClick}
                variant="contained"
                color="primary"
                size="small"
                sx={{ px: 2.5, py: 0.9, fontSize: "0.85rem" }}
              >
                Join Now
              </Button>
            </Box>

            {/* ── Mobile: logo text + hamburger ───────────────────────── */}
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700,
                fontSize:   "1.3rem",
                letterSpacing: "0.06em",
                color:      COLORS.textPrimary,
                flexGrow:   1,
                display:    { xs: "block", sm: "none" },
                ml: 1,
              }}
            >
              POOLLY
            </Typography>

            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton
                onClick={() => setDrawerOpen(true)}
                sx={{
                  color: COLORS.textPrimary,
                  border: `1px solid ${COLORS.border}`,
                  borderRadius: "10px",
                  p: 0.8,
                }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* ── Mobile Drawer ─────────────────────────────────────────────── */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 300,
            backgroundColor: alpha(COLORS.bg0, 0.97),
            backdropFilter: "blur(24px)",
            borderLeft: `1px solid ${COLORS.border}`,
            p: 0,
          },
        }}
      >
        {/* Drawer header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 3,
            py: 2.5,
            borderBottom: `1px solid ${COLORS.border}`,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <PoolLogo />
            <Typography
              sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontWeight: 700,
                fontSize:   "1.2rem",
                color:      COLORS.textPrimary,
                letterSpacing: "0.06em",
              }}
            >
              POOLLY
            </Typography>
          </Box>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            sx={{ color: COLORS.textSecondary, p: 0.5 }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Nav links */}
        <List sx={{ pt: 2, px: 1.5 }}>
          {navLinks.map((link) => {
            const isActive = activeLink === link.label;
            return (
              <ListItemButton
                key={link.label}
                onClick={() => handleNavClick(link)}
                sx={{
                  borderRadius: "10px",
                  mb: 0.5,
                  backgroundColor: isActive ? alpha(COLORS.green, 0.1) : "transparent",
                  borderLeft: isActive ? `3px solid ${COLORS.green}` : "3px solid transparent",
                  "&:hover": {
                    backgroundColor: alpha(COLORS.green, 0.08),
                  },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 600 : 400,
                    color:      isActive ? COLORS.textPrimary : COLORS.textSecondary,
                    fontSize:   "0.95rem",
                  }}
                />
              </ListItemButton>
            );
          })}
        </List>

        <Divider sx={{ mx: 3, my: 2, borderColor: COLORS.border }} />

        {/* Auth buttons */}
        <Box sx={{ px: 3, display: "flex", flexDirection: "column", gap: 1.5 }}>
          <Button
            fullWidth
            variant="outlined"
            color="primary"
            onClick={() => { setDrawerOpen(false); onLoginClick(); }}
          >
            Sign In
          </Button>
          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={() => { setDrawerOpen(false); onRegisterClick(); }}
          >
            Join Now
          </Button>
        </Box>

        {/* Footer tag */}
        <Box sx={{ position: "absolute", bottom: 24, left: 0, right: 0, textAlign: "center" }}>
          <Typography sx={{ fontSize: "0.65rem", color: COLORS.textMuted, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            The ultimate pool experience
          </Typography>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
