import {
  Box, Container, Grid, Typography, Button, Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { GameRules as ImportedGameRules } from "../data/GameRulesData";
import { COLORS } from "../theme";

type GameName = "8-Ball Pool" | "9-Ball Pool" | "Snooker" | "Straight Pool (14.1 Continuous)";

const games: {
  name: GameName; image: string; description: string;
  focus: string; icon: string; accent: string; accentGlow: string;
}[] = [
  {
    name:       "8-Ball Pool",
    image:      "/8-ball-image.jpg",
    description:"Pocket your seven balls (solids or stripes) then sink the 8. Classic strategy, defensive play and precise positioning define every frame.",
    focus:      "Strategy",
    icon:       "8",
    accent:     COLORS.green,
    accentGlow: COLORS.greenGlow,
  },
  {
    name:       "9-Ball Pool",
    image:      "/9-ball-image.jpg",
    description:"A fast-paced rotation game. Strike balls in order 1–9. Ends the moment the 9 drops legally. Demands aggression and pinpoint shot-making.",
    focus:      "Speed & Offense",
    icon:       "9",
    accent:     "#3b82f6",
    accentGlow: "rgba(59,130,246,0.35)",
  },
  {
    name:       "Snooker",
    image:      "/snooker-image.jpg",
    description:"Larger table, smaller pockets, 15 reds and six colours. The ultimate test of cue-ball control, long-range potting and tactical safety play.",
    focus:      "Control & Tactics",
    icon:       "S",
    accent:     COLORS.gold,
    accentGlow: COLORS.goldGlow,
  },
  {
    name:       "Straight Pool (14.1 Continuous)",
    image:      "/Straight-Pool-Example-1_1.png",
    description:"Call your shot, score a point per pocket. Marathon focus and the ability to chain break shots endlessly separate the legends from the rest.",
    focus:      "Endurance & Precision",
    icon:       "14",
    accent:     "#e879f9",
    accentGlow: "rgba(232,121,249,0.32)",
  },
];

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <Box sx={{
    display: "inline-flex", alignItems: "center", gap: 1,
    mb: 2, px: 2, py: 0.7, borderRadius: "6px",
    border: `1px solid ${COLORS.borderGold}`, background: COLORS.goldDim,
  }}>
    <Box sx={{ width: 5, height: 5, background: COLORS.gold, transform: "rotate(45deg)", flexShrink: 0 }} />
    <Typography sx={{ fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: COLORS.gold }}>
      {children}
    </Typography>
  </Box>
);

export default function GameTypes() {
  const navigate = useNavigate();

  const handleLearnRules = (gameName: GameName) => {
    const rulesMap = ImportedGameRules as Record<GameName, unknown>;
    if (rulesMap[gameName]) {
      const slug = gameName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      navigate(`/rules/${slug}`);
    }
  };

  return (
    <Box sx={{
      py: { xs: 8, md: 11 },
      backgroundColor: COLORS.bg2,
      color: "#fff",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Ambient orbs */}
      <Box sx={{ position: "absolute", top: "-10%", right: "-5%", width: 440, height: 440, borderRadius: "50%", background: `radial-gradient(circle, ${COLORS.greenDim}, transparent 70%)`, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", bottom: "-10%", left: "-5%", width: 320, height: 320, borderRadius: "50%", background: `radial-gradient(circle, rgba(201,168,76,0.06), transparent 70%)`, pointerEvents: "none" }} />

      <Container maxWidth="xl">
        {/* ── Section header ─────────────────────────────────────────────── */}
        <Box sx={{ mb: { xs: 5, md: 7 }, display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "flex-end" }, justifyContent: "space-between", gap: 3 }}>
          <Box>
            <SectionLabel>Cue Sports</SectionLabel>
            <Typography variant="h2" sx={{ mb: 1, maxWidth: 480 }}>
              Explore the World of{" "}
              <Box component="span" sx={{
                background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.gold})`,
                backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>
                Cues
              </Box>
            </Typography>
            <Typography variant="body1" sx={{ color: COLORS.textSecondary, maxWidth: 400, lineHeight: 1.7 }}>
              Four disciplines. One obsession. Choose your game.
            </Typography>
          </Box>

          {/* Discipline count pills */}
          <Stack direction="row" spacing={1} flexShrink={0}>
            {["8-Ball", "9-Ball", "Snooker", "14.1"].map((label) => (
              <Box key={label} sx={{
                px: 1.6, py: 0.7, borderRadius: "8px",
                border: `1px solid ${COLORS.border}`,
                background: COLORS.glassBase, backdropFilter: "blur(8px)",
              }}>
                <Typography sx={{ fontSize: "0.7rem", fontWeight: 600, color: COLORS.textSecondary }}>{label}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* ── Cards — 4 columns on lg, 2 on sm, 1 on xs ─────────────────── */}
        <Grid container spacing={2.5}>
          {games.map((game, index) => (
            <Grid item xs={12} sm={6} lg={3} key={game.name}>
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: index * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ height: "100%" }}
              >
                <Box
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    borderRadius: "18px",
                    overflow: "hidden",
                    background: COLORS.glassBase,
                    backdropFilter: "blur(16px)",
                    border: `1px solid ${COLORS.glassBorder}`,
                    transition: "transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease, border-color 0.35s ease",
                    cursor: "default",
                    "&:hover": {
                      transform: "translateY(-7px)",
                      borderColor: game.accent,
                      boxShadow: `0 18px 48px rgba(0,0,0,0.65), 0 0 0 1px ${game.accent}, 0 0 28px ${game.accentGlow}`,
                      "& .game-image": { transform: "scale(1.07)", filter: "brightness(0.9) saturate(1.15)" },
                      "& .game-ball": { boxShadow: `0 0 20px ${game.accentGlow}` },
                    },
                  }}
                >
                  {/* ── Image ─────────────────────────────────────────────── */}
                  <Box sx={{ position: "relative", overflow: "hidden", height: 148, flexShrink: 0 }}>
                    <Box
                      className="game-image"
                      sx={{
                        width: "100%", height: "100%",
                        backgroundImage: `url(${game.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        filter: "brightness(0.72) saturate(0.85)",
                        transition: "transform 0.55s ease, filter 0.55s ease",
                      }}
                    />

                    {/* Bottom gradient */}
                    <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(11,15,12,0.92) 0%, transparent 55%)" }} />

                    {/* Accent line at very top */}
                    <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${game.accent}, transparent)` }} />

                    {/* Ball badge — top right */}
                    <Box
                      className="game-ball"
                      sx={{
                        position: "absolute", top: 12, right: 12,
                        width: 34, height: 34, borderRadius: "50%",
                        background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.35), ${game.accent} 65%, rgba(0,0,0,0.5))`,
                        boxShadow: `0 3px 12px ${game.accentGlow}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        transition: "box-shadow 0.35s ease",
                      }}
                    >
                      <Typography sx={{ fontWeight: 900, fontSize: game.icon.length > 1 ? "0.7rem" : "0.88rem", color: "#fff", lineHeight: 1, textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}>
                        {game.icon}
                      </Typography>
                    </Box>

                    {/* Focus tag — bottom left of image */}
                    <Box sx={{
                      position: "absolute", bottom: 10, left: 12,
                      px: 1.2, py: 0.35, borderRadius: "5px",
                      background: `rgba(0,0,0,0.55)`, backdropFilter: "blur(6px)",
                      border: `1px solid ${game.accent}44`,
                    }}>
                      <Typography sx={{ fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.13em", textTransform: "uppercase", color: game.accent }}>
                        {game.focus}
                      </Typography>
                    </Box>
                  </Box>

                  {/* ── Content ───────────────────────────────────────────── */}
                  <Box sx={{ p: 2, flexGrow: 1, display: "flex", flexDirection: "column", gap: 1 }}>
                    {/* Title */}
                    <Typography sx={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: "1.05rem", fontWeight: 700, lineHeight: 1.25,
                      color: COLORS.textPrimary,
                    }}>
                      {game.name}
                    </Typography>

                    {/* Description — compact, 3-line clamp */}
                    <Typography sx={{
                      fontSize: "0.76rem", color: COLORS.textSecondary, lineHeight: 1.6,
                      display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden",
                      flexGrow: 1,
                    }}>
                      {game.description}
                    </Typography>

                    {/* ── Buttons ───────────────────────────────────────────── */}
                    <Stack
                      direction="row" spacing={1}
                      sx={{ pt: 1.5, borderTop: `1px solid ${COLORS.border}` }}
                    >
                      <Button
                        variant="contained"
                        size="small"
                        sx={{
                          flex: 1, py: 0.75, fontSize: "0.72rem", fontWeight: 700,
                          background: `linear-gradient(135deg, ${game.accent}, ${game.accent}cc)`,
                          boxShadow: `0 3px 12px ${game.accentGlow}`,
                          "&:hover": { boxShadow: `0 5px 18px ${game.accentGlow}`, transform: "translateY(-1px)" },
                          transition: "all 0.2s ease",
                        }}
                      >
                        Play Now
                      </Button>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleLearnRules(game.name)}
                        sx={{
                          flex: 1, py: 0.75, fontSize: "0.72rem", fontWeight: 600,
                          borderColor: `${game.accent}55`,
                          color: game.accent,
                          "&:hover": { borderColor: game.accent, bgcolor: `${game.accent}12` },
                          transition: "all 0.2s ease",
                        }}
                      >
                        Rules
                      </Button>
                    </Stack>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* ── Bottom strip — discipline comparison ────────────────────────── */}
        <Box sx={{
          mt: 5, p: { xs: 2.5, md: 3 },
          borderRadius: "16px",
          background: COLORS.glassBase,
          backdropFilter: "blur(12px)",
          border: `1px solid ${COLORS.glassBorder}`,
          display: "flex",
          flexWrap: "wrap",
          gap: { xs: 3, md: 0 },
          justifyContent: "space-around",
        }}>
          {[
            { label: "Players per game",  values: ["2",     "2",    "2",     "2+"]    },
            { label: "Table size",        values: ["9ft",   "9ft",  "12ft",  "9ft"]   },
            { label: "Balls used",        values: ["16",    "10",   "22",    "15+"]   },
            { label: "Skill focus",       values: ["Strat.","Speed","Tact.", "Endur."] },
          ].map((row) => (
            <Box key={row.label} sx={{ textAlign: "center", minWidth: 80 }}>
              <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.13em", textTransform: "uppercase", color: COLORS.textMuted, mb: 1.5 }}>
                {row.label}
              </Typography>
              <Stack direction="row" spacing={1} justifyContent="center">
                {row.values.map((val, i) => (
                  <Box key={i} sx={{
                    width: 36, height: 28, borderRadius: "7px",
                    background: `${games[i].accent}14`,
                    border: `1px solid ${games[i].accent}33`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: games[i].accent }}>{val}</Typography>
                  </Box>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
