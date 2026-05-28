import { createTheme, alpha } from "@mui/material/styles";

// ─── Design Tokens ───────────────────────────────────────────────────────────
export const COLORS = {
  // Backgrounds — layered dark with green undertone
  bg0: "#080a09",          // deepest — navbar bg
  bg1: "#0c0f0d",          // base page
  bg2: "#111512",          // section alt
  bg3: "#161b17",          // card surface
  bg4: "#1c2320",          // card elevated / hover

  // Glass surfaces
  glassBase:   "rgba(16, 24, 18, 0.72)",
  glassBorder: "rgba(11, 132, 87, 0.18)",
  glassHover:  "rgba(11, 132, 87, 0.10)",

  // Primary — rich forest green
  green:       "#0b8457",
  greenLight:  "#13a86d",
  greenDim:    "rgba(11, 132, 87, 0.15)",
  greenGlow:   "rgba(11, 132, 87, 0.35)",

  // Gold accent — muted, luxe
  gold:        "#c9a84c",
  goldLight:   "#e0c06a",
  goldDim:     "rgba(201, 168, 76, 0.12)",
  goldGlow:    "rgba(201, 168, 76, 0.28)",

  // Text hierarchy
  textPrimary:   "#f0ede8",   // warm white — not cold
  textSecondary: "#9ca89e",   // muted sage-grey
  textMuted:     "#5a6b5d",   // very dim

  // Borders / dividers
  border:     "rgba(255,255,255,0.06)",
  borderGold: "rgba(201, 168, 76, 0.22)",
};

// ─── Theme ───────────────────────────────────────────────────────────────────
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main:         COLORS.green,
      light:        COLORS.greenLight,
      contrastText: "#ffffff",
    },
    secondary: {
      main:         COLORS.gold,
      light:        COLORS.goldLight,
      contrastText: "#080a09",
    },
    background: {
      default: COLORS.bg1,
      paper:   COLORS.bg3,
    },
    text: {
      primary:   COLORS.textPrimary,
      secondary: COLORS.textSecondary,
    },
    divider: COLORS.border,
  },

  typography: {
    fontFamily: "'DM Sans', sans-serif",

    h1: {
      fontFamily:    "'Cormorant Garamond', serif",
      fontWeight:    700,
      fontSize:      "clamp(2.8rem, 6vw, 5.5rem)",
      letterSpacing: "-0.01em",
      lineHeight:    1.05,
      color:         COLORS.textPrimary,
    },
    h2: {
      fontFamily:    "'Cormorant Garamond', serif",
      fontWeight:    600,
      fontSize:      "clamp(2rem, 4vw, 3.2rem)",
      letterSpacing: "-0.01em",
      lineHeight:    1.15,
      color:         COLORS.textPrimary,
    },
    h3: {
      fontFamily:    "'Cormorant Garamond', serif",
      fontWeight:    600,
      fontSize:      "clamp(1.6rem, 3vw, 2.4rem)",
      letterSpacing: "0",
      color:         COLORS.textPrimary,
    },
    h4: {
      fontFamily:    "'Cormorant Garamond', serif",
      fontWeight:    600,
      fontSize:      "clamp(1.3rem, 2.5vw, 1.9rem)",
      color:         COLORS.textPrimary,
    },
    h5: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      fontSize:   "1.15rem",
      color:      COLORS.textPrimary,
    },
    h6: {
      fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600,
      fontSize:   "1rem",
      color:      COLORS.textPrimary,
    },
    body1: {
      fontSize:   "1rem",
      lineHeight: 1.7,
      color:      COLORS.textSecondary,
    },
    body2: {
      fontSize:   "0.875rem",
      lineHeight: 1.65,
      color:      COLORS.textSecondary,
    },
    caption: {
      fontSize:      "0.75rem",
      letterSpacing: "0.06em",
      color:         COLORS.textMuted,
    },
    overline: {
      fontFamily:    "'DM Sans', sans-serif",
      fontWeight:    600,
      fontSize:      "0.7rem",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
    },
    button: {
      fontFamily:    "'DM Sans', sans-serif",
      fontWeight:    600,
      letterSpacing: "0.04em",
      textTransform: "none",
    },
  },

  shape: { borderRadius: 12 },

  shadows: [
    "none",
    "0 1px 3px rgba(0,0,0,0.4)",
    "0 2px 8px rgba(0,0,0,0.5)",
    "0 4px 16px rgba(0,0,0,0.55)",
    "0 6px 24px rgba(0,0,0,0.6)",
    "0 8px 32px rgba(0,0,0,0.65)",
    "0 12px 40px rgba(0,0,0,0.7)",
    "0 16px 48px rgba(0,0,0,0.72)",
    "0 20px 56px rgba(0,0,0,0.74)",
    "0 24px 64px rgba(0,0,0,0.76)",
    "0 28px 72px rgba(0,0,0,0.78)",
    "0 32px 80px rgba(0,0,0,0.80)",
    "0 36px 88px rgba(0,0,0,0.82)",
    "0 40px 96px rgba(0,0,0,0.84)",
    "0 44px 104px rgba(0,0,0,0.86)",
    "0 48px 112px rgba(0,0,0,0.88)",
    "0 52px 120px rgba(0,0,0,0.90)",
    "0 56px 128px rgba(0,0,0,0.91)",
    "0 60px 136px rgba(0,0,0,0.92)",
    "0 64px 144px rgba(0,0,0,0.93)",
    "0 68px 152px rgba(0,0,0,0.94)",
    "0 72px 160px rgba(0,0,0,0.95)",
    "0 76px 168px rgba(0,0,0,0.96)",
    "0 80px 176px rgba(0,0,0,0.97)",
    "0 84px 184px rgba(0,0,0,0.98)",
  ],

  components: {
    // ── Global CSS baseline ──────────────────────────────────────────────
    MuiCssBaseline: {
      styleOverrides: `
        *, *::before, *::after { box-sizing: border-box; }

        html { scroll-behavior: smooth; }

        body {
          margin: 0;
          padding: 0;
          background-color: ${COLORS.bg1};
          color: ${COLORS.textPrimary};
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          overflow-x: hidden;
        }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: ${COLORS.bg0}; }
        ::-webkit-scrollbar-thumb {
          background: ${COLORS.green};
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover { background: ${COLORS.greenLight}; }

        /* Selection */
        ::selection {
          background: ${COLORS.greenDim};
          color: ${COLORS.textPrimary};
        }

        a {
          color: ${COLORS.green};
          text-decoration: none;
        }
        a:hover { color: ${COLORS.greenLight}; }
      `,
    },

    // ── AppBar ───────────────────────────────────────────────────────────
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: alpha(COLORS.bg0, 0.88),
          backdropFilter:  "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          borderBottom:    `1px solid ${COLORS.border}`,
          boxShadow:       "0 1px 0 rgba(11,132,87,0.12), 0 4px 24px rgba(0,0,0,0.5)",
        },
      },
    },

    // ── Card — glassmorphism base ────────────────────────────────────────
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: COLORS.glassBase,
          backdropFilter:  "blur(16px) saturate(160%)",
          WebkitBackdropFilter: "blur(16px) saturate(160%)",
          border:          `1px solid ${COLORS.glassBorder}`,
          borderRadius:    "16px",
          boxShadow:       `0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.04)`,
          transition:      "transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.35s ease, border-color 0.35s ease",
          "&:hover": {
            transform:   "translateY(-6px)",
            boxShadow:   `0 20px 48px rgba(0,0,0,0.7), 0 0 0 1px ${COLORS.green}, 0 0 32px ${COLORS.greenGlow}`,
            borderColor: COLORS.green,
          },
        },
      },
    },

    // ── Button ───────────────────────────────────────────────────────────
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius:  "50px",
          padding:       "10px 28px",
          fontWeight:    600,
          letterSpacing: "0.03em",
          transition:    "all 0.25s ease",
        },
        containedPrimary: {
          background:  `linear-gradient(135deg, ${COLORS.green} 0%, ${COLORS.greenLight} 100%)`,
          boxShadow:   `0 4px 16px ${COLORS.greenGlow}`,
          "&:hover": {
            boxShadow: `0 6px 24px ${COLORS.greenGlow}, 0 0 0 2px rgba(11,132,87,0.3)`,
            transform: "translateY(-1px)",
          },
          "&:active": { transform: "translateY(0)" },
        },
        containedSecondary: {
          background:  `linear-gradient(135deg, ${COLORS.gold} 0%, ${COLORS.goldLight} 100%)`,
          color:       "#0a0d0b",
          boxShadow:   `0 4px 16px ${COLORS.goldGlow}`,
          "&:hover": {
            boxShadow: `0 6px 24px ${COLORS.goldGlow}`,
            transform: "translateY(-1px)",
          },
        },
        outlinedPrimary: {
          borderColor:     COLORS.green,
          color:           COLORS.green,
          borderWidth:     "1.5px",
          "&:hover": {
            borderColor:     COLORS.greenLight,
            color:           COLORS.greenLight,
            backgroundColor: COLORS.greenDim,
            borderWidth:     "1.5px",
          },
        },
        outlinedSecondary: {
          borderColor: COLORS.gold,
          color:       COLORS.gold,
          borderWidth: "1.5px",
          "&:hover": {
            borderColor:     COLORS.goldLight,
            color:           COLORS.goldLight,
            backgroundColor: COLORS.goldDim,
            borderWidth:     "1.5px",
          },
        },
        text: {
          "&:hover": { backgroundColor: COLORS.glassHover },
        },
      },
    },

    // ── TextField ────────────────────────────────────────────────────────
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: alpha(COLORS.bg3, 0.8),
            borderRadius:    "10px",
            "& fieldset": { borderColor: COLORS.border },
            "&:hover fieldset": { borderColor: alpha(COLORS.green, 0.5) },
            "&.Mui-focused fieldset": { borderColor: COLORS.green },
          },
          "& .MuiInputBase-input": { color: COLORS.textPrimary },
          "& .MuiInputLabel-root": { color: COLORS.textSecondary },
          "& .MuiInputLabel-root.Mui-focused": { color: COLORS.green },
        },
      },
    },

    // ── Chip ─────────────────────────────────────────────────────────────
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius:    "6px",
          fontWeight:      600,
          letterSpacing:   "0.06em",
          fontSize:        "0.68rem",
          textTransform:   "uppercase",
        },
      },
    },

    // ── Dialog ───────────────────────────────────────────────────────────
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: COLORS.bg3,
          backdropFilter:  "blur(24px)",
          border:          `1px solid ${COLORS.glassBorder}`,
          borderRadius:    "20px",
          boxShadow:       `0 32px 80px rgba(0,0,0,0.8), 0 0 0 1px ${COLORS.glassBorder}`,
        },
      },
    },

    // ── Divider ──────────────────────────────────────────────────────────
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: COLORS.border },
      },
    },

    // ── Menu ─────────────────────────────────────────────────────────────
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: alpha(COLORS.bg3, 0.95),
          backdropFilter:  "blur(20px)",
          border:          `1px solid ${COLORS.border}`,
          borderRadius:    "14px",
          boxShadow:       "0 16px 48px rgba(0,0,0,0.7)",
        },
      },
    },

    // ── MenuItem ─────────────────────────────────────────────────────────
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius:    "8px",
          margin:          "2px 6px",
          "&:hover": { backgroundColor: COLORS.glassHover },
        },
      },
    },
  },
});

export default theme;