import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0b8457",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#1e293b",
    },
    background: {
      default: "linear-gradient(180deg, #0b0b0b 0%, #101010 40%, #141414 100%)",
      paper: "#202020",
    },
    text: {
      primary: "#ffffff",
      secondary: "#b3b3b3",
    },
  },

  typography: {
    fontFamily: "'Inter', 'Roboto', sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "3rem",
      letterSpacing: "-0.02em",
      color: "#ffffff",
    },
    h2: {
      fontWeight: 600,
      fontSize: "2rem",
      color: "#e0e0e0",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
      color: "#cccccc",
    },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          padding: 0,
          background: "linear-gradient(180deg, #0b0b0b 0%, #141414 100%)",
          color: "#fff",
          transition: "background 1s ease-in-out",
        },
        a: {
          color: "#0b8457",
          textDecoration: "none",
          "&:hover": {
            textDecoration: "underline",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#202020",
          color: "#ffffff",
          borderRadius: "1rem",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.6)",
          transition: "transform 0.3s ease, box-shadow 0.3s ease",
          "&:hover": {
            transform: "translateY(-5px)",
            boxShadow: "0 12px 32px rgba(0, 0, 0, 0.8)",
          },
        },
      },
    },
  },
});

export default theme;
