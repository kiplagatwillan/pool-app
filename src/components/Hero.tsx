import { Box, Typography, Button, Stack, Container } from "@mui/material";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { COLORS } from "../theme";

type HeroProps = {
  onPlayNowClick: () => void;
  onJoinTournamentClick: () => void;
};

const AmbientOrb = ({ color, size, top, left, delay = 0 }: { color: string; size: number; top: string; left: string; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.1, 1] }}
    transition={{ duration: 7 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    style={{ position: "absolute", top, left, width: size, height: size, borderRadius: "50%", background: color, filter: "blur(90px)", pointerEvents: "none", zIndex: 3 }}
  />
);

const FeltLines = () => (
  <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.035, zIndex: 2, pointerEvents: "none" }} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="felt" width="40" height="40" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="40" y2="40" stroke="#0b8457" strokeWidth="0.5" />
        <line x1="40" y1="0" x2="0" y2="40" stroke="#0b8457" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#felt)" />
  </svg>
);

const StatPill = ({ value, label, delay }: { value: string; label: string; delay: number }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.7, ease: "easeOut" }}>
    <Box sx={{ px: 3, py: 1.5, background: "rgba(11,132,87,0.08)", border: "1px solid rgba(11,132,87,0.22)", backdropFilter: "blur(12px)", borderRadius: "12px", textAlign: "center", minWidth: 90 }}>
      <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.7rem", fontWeight: 700, color: COLORS.textPrimary, lineHeight: 1 }}>{value}</Typography>
      <Typography sx={{ fontSize: "0.6rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.textMuted, mt: 0.3 }}>{label}</Typography>
    </Box>
  </motion.div>
);

export default function Hero({ onPlayNowClick, onJoinTournamentClick }: HeroProps) {
  const bgControls = useAnimation();

  useEffect(() => {
    // Phase 1: rush in from deep (tiny + dark → full size + bright), centered
    bgControls.start({
      scale:      [0.55, 0.78, 1.0],
      x:          ["0%", "0%", "0%"],
      opacity:    [0, 0.4, 0.74],
      filter:     ["brightness(0.04) blur(20px)", "brightness(0.3) blur(7px)", "brightness(0.72) blur(0px)"],
      transition: { duration: 3.0, ease: [0.16, 1, 0.3, 1], times: [0, 0.55, 1] },
    }).then(() => {
      // Phase 2: slide right so "saturday" sits on the right, content on left
      bgControls.start({
        x:          "18%",
        scale:      1.08,
        filter:     "brightness(0.68) blur(0px)",
        opacity:    0.76,
        transition: { duration: 1.8, ease: [0.4, 0, 0.2, 1] },
      }).then(() => {
        // Phase 3: gentle Ken Burns — drifts right-to-center and back
        bgControls.start({
          x:          ["18%", "22%", "18%"],
          scale:      [1.08, 1.13, 1.08],
          opacity:    [0.76, 0.78, 0.76],
          filter:     ["brightness(0.68) blur(0px)", "brightness(0.72) blur(0px)", "brightness(0.68) blur(0px)"],
          transition: { duration: 24, repeat: Infinity, ease: "easeInOut" },
        });
      });
    });
  }, []);

  return (
    <Box sx={{ position: "relative", height: "100vh", minHeight: 680, display: "flex", alignItems: "center", overflow: "hidden", bgcolor: COLORS.bg0 }}>

      {/* ── Background image — rushes in then slides right ─────────────── */}
      <motion.div
        animate={bgControls}
        initial={{ scale: 0.55, x: "0%", opacity: 0, filter: "brightness(0.04) blur(20px)" }}
        style={{
          position: "absolute", inset: 0, zIndex: 1,
          backgroundImage: "url(/background-image.png)",
          backgroundSize: "cover",
          backgroundPosition: "center 28%",
          transformOrigin: "center center",
          willChange: "transform, opacity, filter",
        }}
      />

      {/* ── Vignette — stronger on left so text pops, lighter on right ─── */}
      <Box sx={{
        position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none",
        background: `
          linear-gradient(to right,
            rgba(8,10,9,0.92) 0%,
            rgba(8,10,9,0.72) 38%,
            rgba(8,10,9,0.28) 65%,
            rgba(8,10,9,0.10) 100%
          )
        `,
      }} />

      {/* ── Bottom fade ─────────────────────────────────────────────────── */}
      <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 200, background: `linear-gradient(to bottom, transparent, ${COLORS.bg1})`, zIndex: 4, pointerEvents: "none" }} />

      {/* ── Green diagonal tint upper-left ──────────────────────────────── */}
      <Box sx={{ position: "absolute", inset: 0, zIndex: 2, background: "linear-gradient(135deg, rgba(11,132,87,0.12) 0%, transparent 45%)", pointerEvents: "none" }} />

      <FeltLines />
      <AmbientOrb color="rgba(11,132,87,0.45)"  size={520} top="-10%" left="-8%"  delay={3.5} />
      <AmbientOrb color="rgba(201,168,76,0.20)" size={260} top="5%"   left="30%"  delay={5} />

      {/* ── Content — pinned to the LEFT so image "saturday" shows right ── */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 10 }}>
        <Box sx={{ maxWidth: { xs: "100%", md: 600 } }}>

          {/* Gold badge */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.2, duration: 0.7, ease: "easeOut" }}>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 3, px: 2, py: 0.75, borderRadius: "6px", border: `1px solid ${COLORS.borderGold}`, background: COLORS.goldDim }}>
              <Box sx={{ width: 6, height: 6, background: COLORS.gold, transform: "rotate(45deg)", flexShrink: 0 }} />
              <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: COLORS.gold }}>
                The Premier Billiards Platform
              </Typography>
            </Box>
          </motion.div>

          {/* H1 */}
          <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.95, ease: [0.16, 1, 0.3, 1] }}>
            <Typography variant="h1" sx={{
              mb: 2.5, fontSize: { xs: "2.8rem", sm: "3.8rem", md: "5rem" }, fontWeight: 700,
              textShadow: "0 4px 32px rgba(0,0,0,0.9)",
              "& em": { fontStyle: "italic", color: "transparent", backgroundImage: `linear-gradient(135deg, ${COLORS.green} 0%, ${COLORS.gold} 100%)`, backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
            }}>
              The Ultimate<br /><em>Pool</em> Experience
            </Typography>
          </motion.div>

          {/* Sub-copy */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.85, duration: 0.8, ease: "easeOut" }}>
            <Typography variant="body1" sx={{ mb: 4.5, maxWidth: 460, fontSize: { xs: "1rem", md: "1.05rem" }, color: "rgba(240,237,232,0.72)", lineHeight: 1.75 }}>
              Step into our arena where precision meets passion. Master the cue, challenge the best, and leave your legacy on the felt.
            </Typography>
          </motion.div>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.05, duration: 0.8, ease: "easeOut" }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 6 }}>
              <Button variant="contained" color="primary" size="large" onClick={onPlayNowClick}
                sx={{ px: 4.5, py: 1.6, fontSize: "1rem", boxShadow: `0 8px 32px ${COLORS.greenGlow}`, "&:hover": { boxShadow: `0 12px 40px ${COLORS.greenGlow}`, transform: "translateY(-2px)" }, transition: "all 0.3s ease" }}>
                Explore Game Types
              </Button>
              <Button variant="outlined" size="large" onClick={onJoinTournamentClick}
                sx={{ px: 4.5, py: 1.6, fontSize: "1rem", color: COLORS.gold, borderColor: `rgba(201,168,76,0.5)`, borderWidth: "1.5px", "&:hover": { borderColor: COLORS.gold, backgroundColor: COLORS.goldDim, color: COLORS.goldLight, borderWidth: "1.5px" }, transition: "all 0.3s ease" }}>
                View Tournaments
              </Button>
            </Stack>
          </motion.div>

          {/* Stats */}
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap sx={{ gap: 2 }}>
            {[
              { value: "4+",   label: "Game Types",  delay: 3.2 },
              { value: "6",    label: "Tournaments",  delay: 3.32 },
              { value: "$3M+", label: "Prize Pools",  delay: 3.44 },
              { value: "128",  label: "Pro Players",  delay: 3.56 },
            ].map((s) => <StatPill key={s.label} {...s} />)}
          </Stack>
        </Box>
      </Container>

      {/* ── Scroll indicator ────────────────────────────────────────────── */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.5, duration: 1 }}
        style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
        <Typography sx={{ fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: COLORS.textMuted }}>Scroll</Typography>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ width: 1.5, height: 36, background: `linear-gradient(to bottom, ${COLORS.green}, transparent)`, borderRadius: 1 }} />
      </motion.div>
    </Box>
  );
}
