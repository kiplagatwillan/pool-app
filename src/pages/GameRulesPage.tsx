import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  CircularProgress,
} from "@mui/material";
import { GameRules } from "../data/GameRulesData";

const getGameNameFromSlug = (slug: string): string | undefined => {
  switch (slug) {
    case "8-ball-pool":
      return "8-Ball Pool";
    case "9-ball-pool":
      return "9-Ball Pool";
    case "snooker":
      return "Snooker";
    case "straight-pool-14-1-continuous":
      return "Straight Pool (14.1 Continuous)";
    default:
      return undefined;
  }
};

export default function GameRulesPage() {
  const { gameNameSlug } = useParams<{ gameNameSlug: string }>();
  const navigate = useNavigate();

  const gameName = gameNameSlug ? getGameNameFromSlug(gameNameSlug) : undefined;

  const rules = gameName ? GameRules[gameName] : undefined;

  if (!rules) {
    const displayName =
      gameName ||
      (gameNameSlug
        ? gameNameSlug
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ")
        : "Unknown Game");

    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "80vh",
          backgroundColor: "#080808",
          color: "#fff",
          p: 4,
        }}
      >
        <CircularProgress sx={{ color: "#FDCB58", mb: 3 }} />
        <Typography variant="h4" color="#fff" fontWeight={700}>
          404: Rules Not Found
        </Typography>
        <Typography variant="body1" color="#b3b3b3" mb={4}>
          No rules found for the game: "{displayName}".
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/")}
          sx={{
            backgroundColor: "#FDCB58",
            color: "#000",
            fontWeight: 700,
            borderRadius: "50px",
          }}
        >
          Go Back Home
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: "#080808",
        color: "#fff",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="lg">
        <Button
          variant="outlined"
          onClick={() => navigate(-1)}
          sx={{
            mb: 4,
            borderColor: "rgba(253, 203, 88, 0.5)",
            color: "#FDCB58",
            fontWeight: 600,
            borderRadius: "50px",
            "&:hover": { borderColor: "#fff", color: "#fff" },
          }}
        >
          &lt; Back to Game Types
        </Button>

        <Box
          sx={{
            p: { xs: 4, md: 8 },
            backgroundColor: "#1b1b1b",
            borderRadius: "1rem",
            boxShadow: "0 15px 40px rgba(0, 0, 0, 0.9)",
            border: "2px solid #FDCB58",
          }}
        >
          <Typography variant="h3" fontWeight={800} color="#FDCB58" mb={1}>
            Official Rules
          </Typography>
          <Typography variant="h4" fontWeight={600} color="#fff" mb={3}>
            {rules.title}
          </Typography>

          <Divider sx={{ mb: 6, bgcolor: "rgba(255,255,255,0.1)" }} />

          <Grid container spacing={6}>
            {rules.sections.map((section, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Box sx={{ mb: 4 }}>
                  <Typography
                    variant="h5"
                    fontWeight={700}
                    mb={2}
                    sx={{
                      color: "#fff",
                      borderBottom: "2px solid rgba(253, 203, 88, 0.3)",
                      pb: 1,
                    }}
                  >
                    {section.heading}
                  </Typography>
                  <List sx={{ ml: 1 }}>
                    {section.points.map((point, i) => (
                      <ListItem
                        key={i}
                        sx={{ px: 0, py: 1, alignItems: "flex-start" }}
                      >
                        <ListItemIcon
                          sx={{ minWidth: "30px", color: "#FDCB58", mt: 0.5 }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="currentColor"
                            viewBox="0 0 16 16"
                          >
                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022l-4.5 5.5-2.433-2.433a.75.75 0 0 0-1.06 1.06L6.5 11.25l5.15-6.19a.75.75 0 0 0-.022-1.08z" />
                          </svg>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography
                              variant="body1"
                              color="#c9c9c9"
                              sx={{ lineHeight: 1.8 }}
                            >
                              {point}
                            </Typography>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
