import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Stack,
  Divider,
} from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import { GameRules as ImportedGameRules } from "../data/GameRulesData";

type GameName =
  | "8-Ball Pool"
  | "9-Ball Pool"
  | "Snooker"
  | "Straight Pool (14.1 Continuous)";

const games: {
  name: GameName;
  image: string;
  description: string;
  focus: string;
}[] = [
  {
    name: "8-Ball Pool",
    image: "/8-ball-image.jpg",
    description:
      "The classic choice: pocket your designated set of seven balls (solids or stripes) and then the **8-ball**. Requires consistent positioning and defensive play to outmaneuver your opponent.",
    focus: "Strategy & Positioning",
  },
  {
    name: "9-Ball Pool",
    image: "/9-ball-image.jpg",
    description:
      "A fast-paced, offensive rotation game. Balls must be struck in numerical order (1 through 9). The game ends when the **9-ball** is legally pocketed. Demands aggressive shot-making.",
    focus: "Speed & Offense",
  },
  {
    name: "Snooker",
    image: "/snooker-image.jpg",
    description:
      "Played on a much larger table with smaller pockets, using 15 reds and six colors. It's the ultimate test of cue-ball **control** and long-range potting, where tactical safeties are paramount.",
    focus: "Control & Tactics",
  },
  {
    name: "Straight Pool (14.1 Continuous)",
    image: "/Straight-Pool-Example-1_1.png",
    description:
      "A high-score game where players call their shot and ball, scoring points for each successful pocket. Focuses on continually setting up perfect **break shots**, demanding marathon-level focus.",
    focus: "Endurance & Precision",
  },
];

const MotionCard = motion(Card);

export default function GameTypes() {
  const navigate = useNavigate();

  const handleLearnRules = (gameName: GameName) => {
    const rulesMap = ImportedGameRules as Record<GameName, any>;

    if (rulesMap[gameName]) {
      const gameSlug = gameName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      navigate(`/rules/${gameSlug}`);
    } else {
      console.error(`Rules for ${gameName} not found.`);
    }
  };

  return (
    <Box
      sx={{
        py: { xs: 10, md: 14 },
        backgroundColor: "#101010",
        color: "#fff",
      }}
    >
      <Container maxWidth="lg" sx={{ textAlign: "center" }}>
        <Typography
          variant="h3"
          fontWeight={800}
          sx={{ color: "#fff", mb: 1, textShadow: "0 2px 5px rgba(0,0,0,0.5)" }}
        >
          Explore the World of Cue Sports
        </Typography>
        <Typography
          variant="h6"
          sx={{ color: "#FDCB58", fontWeight: 700, mb: 2 }}
        >
          Types of Games You Can Master
        </Typography>
        <Divider
          sx={{
            bgcolor: "#FDCB58",
            width: 150,
            mx: "auto",
            mb: 8,
            height: 4,
            borderRadius: 2,
          }}
        />

        <Grid
          container
          spacing={4}
          justifyContent="center"
          alignItems="stretch"
        >
          {games.map((game, index) => (
            <Grid item xs={12} sm={12} lg={6} key={game.name}>
              <MotionCard
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{
                  y: -5,
                  scale: 1.01,
                  boxShadow: "0 10px 40px rgba(253, 203, 88, 0.4)",
                }}
                sx={{
                  backgroundColor: "#1b1b1b",
                  color: "white",
                  borderRadius: "1.5rem",
                  overflow: "hidden",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                  height: "100%",

                  display: "flex",
                  flexDirection: "column",
                  border: "2px solid rgba(253, 203, 88, 0.1)",
                }}
              >
                <Box
                  sx={{
                    overflow: "hidden",
                    width: "100%",

                    aspectRatio: "2.5 / 1",
                    height: { xs: 180, sm: 220 },
                  }}
                >
                  <CardMedia
                    component="img"
                    image={game.image}
                    alt={game.name}
                    sx={{
                      height: "100%",
                      width: "100%",
                      objectFit: "cover",
                      filter: "brightness(0.9)",
                      transition: "transform 0.5s ease",
                      "&:hover": { transform: "scale(1.1)" },
                    }}
                  />
                </Box>

                <CardContent sx={{ flexGrow: 1, p: { xs: 3, md: 4 } }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "inline-block",
                      mb: 1,
                      px: 2,
                      py: 0.5,
                      borderRadius: "1rem",
                      backgroundColor: "rgba(253, 203, 88, 0.1)",
                      color: "#FDCB58",
                      fontWeight: 700,
                      letterSpacing: 1,
                      textTransform: "uppercase",
                    }}
                  >
                    {game.focus}
                  </Typography>

                  <Typography variant="h5" fontWeight={800} mb={1}>
                    {game.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="#b3b3b3"
                    mb={2}
                    sx={{ minHeight: 60, lineHeight: 1.5 }}
                  >
                    {game.description}
                  </Typography>

                  <Stack
                    direction="row"
                    spacing={2}
                    justifyContent="flex-start"
                    sx={{
                      pt: 1.5,
                      borderTop: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <Button
                      variant="contained"
                      size="small"
                      sx={{
                        backgroundColor: "#FDCB58",
                        color: "#000",
                        fontWeight: 700,
                        borderRadius: "50px",
                        px: 2,
                        py: 0.5,
                        fontSize: "0.8rem",
                        textTransform: "uppercase",
                        "&:hover": {
                          backgroundColor: "#fff",
                          transform: "scale(1.05)",
                          boxShadow: "0 4px 15px rgba(253, 203, 88, 0.6)",
                        },
                      }}
                    >
                      Play Now
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => handleLearnRules(game.name)}
                      sx={{
                        borderColor: "rgba(253, 203, 88, 0.5)",
                        color: "#FDCB58",
                        fontWeight: 600,
                        borderRadius: "50px",
                        px: 2,
                        py: 0.5,
                        fontSize: "0.8rem",
                        textTransform: "uppercase",
                        "&:hover": {
                          borderColor: "#fff",
                          color: "#fff",
                          backgroundColor: "rgba(253, 203, 88, 0.1)",
                        },
                      }}
                    >
                      Learn Rules
                    </Button>
                  </Stack>
                </CardContent>
              </MotionCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
