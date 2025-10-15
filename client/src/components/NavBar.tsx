import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Divider,
  Container,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SportsTennisIcon from "@mui/icons-material/SportsTennis";

interface NavLink {
  label: string;
  onClick: () => void;
}

export interface NavbarProps {
  onScrollToGameTypes: () => void;
  onScrollToProducts: () => void;
  onScrollToTournaments: () => void;
  onScrollToClubs: () => void;
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  onScrollToGameTypes,
  onScrollToProducts,
  onScrollToTournaments,
  onScrollToClubs,

  onLoginClick,
  onRegisterClick,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const navLinks: NavLink[] = [
    {
      label: "Home",
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
    { label: "Game Types", onClick: onScrollToGameTypes },
    { label: "Tournaments", onClick: onScrollToTournaments },
    { label: "Clubs", onClick: onScrollToClubs },
    { label: "Equipment", onClick: onScrollToProducts },
  ];

  const handleMenuItemClick = (onClick: () => void) => {
    handleMenuClose();
    onClick();
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        bgcolor: "rgba(0, 0, 0, 0.95)",
        backdropFilter: "blur(5px)",
        boxShadow: "0 2px 10px rgba(11, 132, 87, 0.4)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <SportsTennisIcon
            sx={{
              display: { xs: "none", md: "flex" },
              mr: 1,
              color: "primary.main",
            }}
          />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 2,
              display: { xs: "none", md: "flex" },
              fontWeight: 800,
              letterSpacing: ".1rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            Poolly
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
            {navLinks.map((link) => (
              <Button
                key={link.label}
                onClick={link.onClick}
                sx={{
                  my: 2,
                  color: "white",
                  display: "block",
                  fontWeight: 600,
                  "&:hover": { color: "primary.main" },
                }}
              >
                {link.label}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 0, display: { xs: "none", md: "flex" } }}>
            <Button
              onClick={onRegisterClick}
              variant="contained"
              color="primary"
              sx={{
                mr: 1,
                borderRadius: "2rem",
                fontWeight: 600,
                boxShadow: "0 4px 10px rgba(11,132,87,0.4)",
              }}
            >
              Register
            </Button>

            <Button
              onClick={onLoginClick}
              variant="outlined"
              sx={{
                borderRadius: "2rem",
                fontWeight: 600,
                borderColor: "primary.main",
                color: "primary.main",
                "&:hover": { borderColor: "#fff", color: "#fff" },
              }}
            >
              Login
            </Button>
          </Box>

          <SportsTennisIcon
            sx={{
              display: { xs: "flex", md: "none" },
              mr: 1,
              color: "primary.main",
            }}
          />
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 2,
              display: { xs: "flex", md: "none" },
              flexGrow: 1,
              fontWeight: 800,
              letterSpacing: ".1rem",
              color: "inherit",
              textDecoration: "none",
            }}
          >
            Poolly
          </Typography>

          <Box sx={{ flexGrow: 0, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenuOpen}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              sx={{
                display: { xs: "block", md: "none" },
                "& .MuiPaper-root": { bgcolor: "#1a1a1a" },
              }}
            >
              {navLinks.map((link) => (
                <MenuItem
                  key={link.label}
                  onClick={() => handleMenuItemClick(link.onClick)}
                >
                  <Typography textAlign="center" color="white">
                    {link.label}
                  </Typography>
                </MenuItem>
              ))}
              <Divider sx={{ bgcolor: "rgba(255,255,255,0.1)" }} />

              <MenuItem onClick={() => handleMenuItemClick(onRegisterClick)}>
                <Typography textAlign="center" color="primary.main">
                  Register
                </Typography>
              </MenuItem>
              <MenuItem onClick={() => handleMenuItemClick(onLoginClick)}>
                <Typography textAlign="center" color="primary.main">
                  Login
                </Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
