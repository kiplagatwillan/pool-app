
import { Box, Typography } from "@mui/material";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS } from "../theme";

const quotes = [
  { text: "The difference between a good player and a great player is the mental game.", author: "Efren 'Bata' Reyes" },
  { text: "My mindset is that I'm going to win every single tournament I play in. That's the mentality you have to have.", author: "Ronnie O'Sullivan" },
  { text: "Billiards is a science in geometry and physics, a chess game with balls.", author: "Willie Mosconi" },
  { text: "It's about having that sheer determination not to give up, even when things are going wrong.", author: "Mark Selby" },
  { text: "In pool, you must always be thinking three shots ahead.", author: "Rudolf Wanderone (Minnesota Fats)" },
  { text: "The art of snooker is to know when to take a chance and when to play safe. It's life in miniature.", author: "Steve Davis" },
  { text: "When you start thinking about the trophy, you stop concentrating on the next shot. Be in the moment.", author: "Stephen Hendry" },
  { text: "Focus is a matter of deciding what things you're not going to do. Everything else is distraction.", author: "John Higgins" },
];

const INTERVAL_MS = 3800;

// A single floating toast bubble
const ToastBubble = ({
  quote, index, total,
}: { quote: { text: string; author: string }; index: number; total: number }) => {
  const isLeft   = index % 2 === 0;
  const isCenter = index === Math.floor(total / 2);

  return (
    <motion.div
      key={index}
      initial={{ opacity: 0, scale: 0.78, y: 28 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: -20 }}
      transition={{ duration: 0.55, ease: [0.34, 1.3, 0.64, 1] }}
      style={{
        position:  "absolute",
        bottom:    `${10 + index * 110}px`,
        left:      isCenter ? "50%" : isLeft ? "4%" : "auto",
        right:     !isCenter && !isLeft ? "4%" : undefined,
        transform: isCenter ? "translateX(-50%)" : undefined,
        width:     "clamp(240px, 38%, 360px)",
        zIndex:    10 + index,
        pointerEvents: "none",
      }}
    >
      <Box sx={{
        p:              "14px 18px",
        background:     isCenter
          ? `linear-gradient(135deg, rgba(11,132,87,0.18), rgba(20,30,22,0.92))`
          : "rgba(16, 24, 18, 0.86)",
        backdropFilter: "blur(20px) saturate(160%)",
        border:         `1px solid ${isCenter ? COLORS.green : COLORS.glassBorder}`,
        borderRadius:   isLeft ? "4px 18px 18px 18px" : isCenter ? "18px" : "18px 4px 18px 18px",
        boxShadow:      isCenter
          ? `0 8px 40px rgba(11,132,87,0.3), inset 0 1px 0 rgba(255,255,255,0.06)`
          : "0 6px 28px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.04)",
      }}>
        {/* Quote text */}
        <Typography sx={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize:   "0.92rem",
          fontStyle:  "italic",
          fontWeight: 400,
          color:      COLORS.textPrimary,
          lineHeight: 1.6,
          mb:         1,
          opacity:    0.92,
        }}>
          "{quote.text}"
        </Typography>
        {/* Author */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ width: 20, height: 1.5, background: `linear-gradient(90deg, ${COLORS.green}, ${COLORS.gold})`, borderRadius: 1 }} />
          <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.gold }}>
            {quote.author}
          </Typography>
        </Box>
      </Box>
    </motion.div>
  );
};

// Floating pool ball icon
const FloatingBall = ({ num, x, y, delay }: { num: number; x: string; y: string; delay: number }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: [0, 0.18, 0.12, 0.18], y: [0, -12, 0] }}
    transition={{ opacity: { duration: 3, delay }, y: { duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay } }}
    style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 1 }}
  >
    <Box sx={{
      width: 40, height: 40, borderRadius: "50%",
      background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.4), ${COLORS.green} 60%, rgba(6,60,36,0.9))`,
      boxShadow: `0 4px 16px rgba(11,132,87,0.4)`,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <Typography sx={{ fontSize: "0.72rem", fontWeight: 800, color: "#fff" }}>{num}</Typography>
    </Box>
  </motion.div>
);

export default function QuoteCarousel() {
  const [visibleSet, setVisibleSet] = useState<number[]>([0, 1, 2]);
  const [allShown, setAllShown] = useState<number[]>([0, 1, 2]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nextRef = useRef(3);

  const addNextQuote = useCallback(() => {
    const next = nextRef.current % quotes.length;
    nextRef.current += 1;

    setVisibleSet((prev) => {
      // Keep max 3 visible, drop oldest
      const updated = [...prev, next];
      return updated.slice(-3);
    });

    setAllShown((prev) =>
      prev.includes(next) ? prev : [...prev, next]
    );
  }, []);

  useEffect(() => {
    timerRef.current = setInterval(addNextQuote, INTERVAL_MS);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [addNextQuote]);

  return (
    <Box sx={{ position: "relative", width: "100%" }}>

      {/* ── Section header ────────────────────────────────────────────── */}
      <Box sx={{ textAlign: "center", mb: 6 }}>
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 2, px: 2, py: 0.75, borderRadius: "6px", border: `1px solid ${COLORS.borderGold}`, background: COLORS.goldDim }}>
          <Box sx={{ width: 5, height: 5, background: COLORS.gold, transform: "rotate(45deg)" }} />
          <Typography sx={{ fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: COLORS.gold }}>
            Words of Wisdom
          </Typography>
        </Box>
        <Typography variant="h2" sx={{ fontWeight: 700 }}>From the Masters</Typography>
        <Box sx={{ width: 56, height: 3, mx: "auto", mt: 2.5, borderRadius: 2, background: `linear-gradient(90deg, ${COLORS.green}, ${COLORS.gold})` }} />
      </Box>

      {/* ── Toast arena ───────────────────────────────────────────────── */}
      <Box sx={{
        position:   "relative",
        height:     480,
        borderRadius: "24px",
        overflow:   "hidden",
        background: `linear-gradient(160deg, rgba(11,18,13,0.98) 0%, rgba(16,26,18,0.96) 50%, rgba(8,12,9,0.98) 100%)`,
        border:     `1px solid ${COLORS.glassBorder}`,
        boxShadow:  `0 24px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.04)`,
      }}>
        {/* Ambient glow behind */}
        <Box sx={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: 500, height: 300, borderRadius: "50%", background: `radial-gradient(ellipse, rgba(11,132,87,0.07), transparent 70%)`, pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -80, right: -80, width: 260, height: 260, borderRadius: "50%", background: `radial-gradient(circle, rgba(201,168,76,0.06), transparent 70%)`, pointerEvents: "none" }} />

        {/* Floating balls */}
        <FloatingBall num={8}  x="5%"   y="8%"  delay={0} />
        <FloatingBall num={9}  x="88%"  y="12%" delay={1.2} />
        <FloatingBall num={1}  x="78%"  y="72%" delay={2.5} />
        <FloatingBall num={15} x="8%"   y="68%" delay={0.8} />

        {/* Large decorative quote mark */}
        <Box sx={{ position: "absolute", top: 24, left: 24, zIndex: 0, opacity: 0.05, lineHeight: 1 }}>
          <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "10rem", fontWeight: 700, color: COLORS.gold, lineHeight: 0.8 }}>
            "
          </Typography>
        </Box>

        {/* Central label */}
        <Box sx={{ position: "absolute", top: 24, left: 0, right: 0, textAlign: "center", zIndex: 2, pointerEvents: "none" }}>
          <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: COLORS.textMuted }}>
            Live from the green
          </Typography>
        </Box>

        {/* Pool table felt dot — centre */}
        <Box sx={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: 10, height: 10, borderRadius: "50%",
          background: COLORS.green,
          boxShadow: `0 0 24px ${COLORS.green}`,
          zIndex: 2,
          opacity: 0.6,
          pointerEvents: "none",
        }} />

        {/* ── The toasting quotes ─────────────────────────────────────── */}
        <AnimatePresence>
          {visibleSet.map((qi, stackIdx) => (
            <ToastBubble
              key={`${qi}-${stackIdx}`}
              quote={quotes[qi % quotes.length]}
              index={stackIdx}
              total={visibleSet.length}
            />
          ))}
        </AnimatePresence>

        {/* Progress dots at bottom */}
        <Box sx={{ position: "absolute", bottom: 18, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 1, zIndex: 20 }}>
          {quotes.map((_, i) => {
            const isActive = visibleSet.includes(i);
            const wasSeen  = allShown.includes(i);
            return (
              <Box key={i} sx={{
                width: isActive ? 18 : 6, height: 6, borderRadius: 3,
                background: isActive
                  ? `linear-gradient(90deg, ${COLORS.green}, ${COLORS.gold})`
                  : wasSeen ? COLORS.textMuted : COLORS.border,
                transition: "all 0.4s ease",
              }} />
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
