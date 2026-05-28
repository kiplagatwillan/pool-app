import React, { useState } from "react";
import {
  Card, CardContent, Typography, Stack, Button, Box,
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, useTheme, useMediaQuery, Grid, Chip,
} from "@mui/material";
import { motion } from "framer-motion";
import { COLORS } from "../theme";

export type TournamentProps = {
  name: string; location: string; dates: string;
  prizePool: number; gameType: string;
  registrationFee: number; description: string;
  tier?: "Major" | "Ranking" | "Blue Ribbon" | "Non-Ranking";
  status?: "Upcoming" | "Live" | "Completed";
};

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

const PinIcon  = () => (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>);
const CalIcon  = () => (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>);
const TrophyIcon = () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="11"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M7 4C7 4 4 4 4 7s3 3 3 3"/><path d="M17 4c0 0 3 0 3 3s-3 3-3 3"/></svg>);

const tierColors: Record<string, { bg: string; text: string; border: string }> = {
  "Major":       { bg: "rgba(201,168,76,0.12)", text: COLORS.gold,        border: COLORS.borderGold },
  "Blue Ribbon": { bg: "rgba(120,80,255,0.10)", text: "#a78bfa",          border: "rgba(120,80,255,0.28)" },
  "Ranking":     { bg: COLORS.greenDim,          text: COLORS.green,       border: "rgba(11,132,87,0.3)" },
  "Non-Ranking": { bg: "rgba(255,255,255,0.05)", text: COLORS.textSecondary, border: COLORS.border },
};

const statusDot: Record<string, string> = {
  "Live":      "#22c55e",
  "Upcoming":  COLORS.gold,
  "Completed": COLORS.textMuted,
};

// ── Registration Dialog ───────────────────────────────────────────────────────
const RegistrationDialog: React.FC<{ open: boolean; onClose: () => void; tournamentName: string; registrationFee: number }> = ({
  open, onClose, tournamentName, registrationFee,
}) => {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", username: "", email: "", country: "", stateRegion: "", password: "" });
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.password || !formData.country) { alert("Please fill in all required fields."); return; }
    alert(`Registered for ${tournamentName}! Fee: ${formatCurrency(registrationFee)}`);
    onClose();
  };
  const fieldSx = {
    "& .MuiOutlinedInput-root": { borderRadius: "10px", backgroundColor: "rgba(255,255,255,0.04)", "& fieldset": { borderColor: COLORS.border }, "&:hover fieldset": { borderColor: COLORS.green }, "&.Mui-focused fieldset": { borderColor: COLORS.green } },
    "& .MuiInputBase-input": { color: COLORS.textPrimary, fontSize: "0.875rem" },
    "& .MuiInputLabel-root": { color: COLORS.textSecondary, fontSize: "0.875rem" },
    "& .MuiInputLabel-root.Mui-focused": { color: COLORS.green },
  };
  return (
    <Dialog open={open} onClose={onClose} fullScreen={fullScreen} maxWidth="xs" fullWidth>
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle sx={{ background: `linear-gradient(135deg, ${COLORS.bg3}, ${COLORS.bg4})`, borderBottom: `1px solid ${COLORS.border}`, pb: 2 }}>
          <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 700, color: COLORS.textPrimary }}>Register for Tournament</Typography>
          <Typography sx={{ fontSize: "0.8rem", color: COLORS.green, fontWeight: 600, mt: 0.25 }}>{tournamentName}</Typography>
        </DialogTitle>
        <DialogContent sx={{ bgcolor: COLORS.bg3, pt: "20px !important" }}>
          <Box sx={{ p: 2, mb: 3, borderRadius: "12px", background: `linear-gradient(135deg, ${COLORS.goldDim}, rgba(201,168,76,0.06))`, border: `1px solid ${COLORS.borderGold}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box>
              <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.textMuted }}>Registration Fee</Typography>
              <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 700, color: COLORS.gold, lineHeight: 1 }}>
                {registrationFee === 0 ? "Free" : formatCurrency(registrationFee)}
              </Typography>
            </Box>
            <TrophyIcon />
          </Box>
          <Grid container spacing={1.5}>
            {[
              { label: "First Name", name: "firstName", xs: 6, required: true },
              { label: "Last Name",  name: "lastName",  xs: 6, required: true },
              { label: "Username",   name: "username",  xs: 12 },
              { label: "Email",      name: "email",     xs: 12, required: true, type: "email" },
              { label: "Password",   name: "password",  xs: 12, required: true, type: "password" },
              { label: "Country",    name: "country",   xs: 6,  required: true },
              { label: "State / Region", name: "stateRegion", xs: 6 },
            ].map((f) => (
              <Grid item xs={f.xs} key={f.name}>
                <TextField label={f.label} name={f.name} type={(f as any).type || "text"} value={(formData as any)[f.name]} onChange={handleChange} required={f.required} fullWidth size="small" sx={fieldSx} />
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions sx={{ bgcolor: COLORS.bg3, borderTop: `1px solid ${COLORS.border}`, p: 2, gap: 1 }}>
          <Button onClick={onClose} variant="outlined" size="small" sx={{ color: COLORS.textSecondary, borderColor: COLORS.border }}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary" sx={{ px: 3 }}>Pay & Register</Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

// ── Tournament Card ───────────────────────────────────────────────────────────
export const TournamentCard: React.FC<TournamentProps> = ({
  name, location, dates, prizePool, gameType, registrationFee, description,
  tier = "Ranking", status = "Upcoming",
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const isInviteOnly = registrationFee === 0;
  const tc = tierColors[tier] ?? tierColors["Ranking"];
  const isMajor = tier === "Major" || tier === "Blue Ribbon";

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        whileHover={{ y: -6 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ height: "100%" }}
      >
        <Card sx={{
          height: "100%", display: "flex", flexDirection: "column",
          position: "relative", overflow: "hidden",
          // Majors get a richer glow on hover
          ...(isMajor && {
            "&:hover": {
              borderColor: COLORS.gold,
              boxShadow: `0 20px 48px rgba(0,0,0,0.7), 0 0 0 1px ${COLORS.gold}, 0 0 32px ${COLORS.goldGlow}`,
            },
          }),
        }}>
          {/* Top accent bar */}
          <Box sx={{ height: isMajor ? 4 : 3, background: isMajor ? `linear-gradient(90deg, ${COLORS.gold}, ${COLORS.green})` : `linear-gradient(90deg, ${COLORS.green}, ${COLORS.gold})`, flexShrink: 0 }} />

          {/* Prize pool hero */}
          <Box sx={{
            px: 2.5, py: 2,
            background: isMajor
              ? `linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(11,132,87,0.08) 100%)`
              : `linear-gradient(135deg, rgba(11,132,87,0.09) 0%, rgba(201,168,76,0.04) 100%)`,
            borderBottom: `1px solid ${COLORS.border}`,
          }}>
            {/* Top row: status dot + tier chip */}
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.2}>
              {/* Status */}
              <Stack direction="row" alignItems="center" spacing={0.6}>
                <Box sx={{ width: 7, height: 7, borderRadius: "50%", bgcolor: statusDot[status], flexShrink: 0,
                  ...(status === "Live" && { boxShadow: `0 0 6px ${statusDot["Live"]}`, animation: "pulse 1.5s infinite" }),
                  "@keyframes pulse": { "0%,100%": { opacity: 1 }, "50%": { opacity: 0.5 } },
                }} />
                <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: statusDot[status] }}>{status}</Typography>
              </Stack>
              {/* Tier chip */}
              <Box sx={{ px: 1.2, py: 0.3, borderRadius: "5px", background: tc.bg, border: `1px solid ${tc.border}` }}>
                <Typography sx={{ fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: tc.text }}>{tier}</Typography>
              </Box>
            </Stack>

            {/* Prize + game type */}
            <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
              <Box>
                <Typography sx={{ fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: COLORS.textMuted, mb: 0.2 }}>Prize Pool</Typography>
                <Typography sx={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: isMajor ? "2rem" : "1.7rem", fontWeight: 700, lineHeight: 1,
                  background: isMajor
                    ? `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.textPrimary})`
                    : `linear-gradient(135deg, ${COLORS.textPrimary} 0%, ${COLORS.gold} 100%)`,
                  backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                  {formatCurrency(prizePool)}
                </Typography>
              </Box>
              <Chip label={gameType} size="small" sx={{
                bgcolor: COLORS.greenDim, color: COLORS.green,
                border: `1px solid rgba(11,132,87,0.3)`,
                fontWeight: 700, fontSize: "0.6rem", letterSpacing: "0.06em", borderRadius: "6px",
              }} />
            </Stack>
          </Box>

          <CardContent sx={{ flexGrow: 1, p: 2.5, display: "flex", flexDirection: "column", gap: 1.2 }}>
            <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 700, lineHeight: 1.3, color: COLORS.textPrimary }}>
              {name}
            </Typography>

            <Stack spacing={0.55}>
              <Stack direction="row" alignItems="center" spacing={0.75}>
                <Box sx={{ color: COLORS.textMuted, display: "flex", flexShrink: 0 }}><PinIcon /></Box>
                <Typography sx={{ fontSize: "0.76rem", color: COLORS.textSecondary }}>{location}</Typography>
              </Stack>
              <Stack direction="row" alignItems="center" spacing={0.75}>
                <Box sx={{ color: COLORS.textMuted, display: "flex", flexShrink: 0 }}><CalIcon /></Box>
                <Typography sx={{ fontSize: "0.76rem", color: COLORS.textSecondary }}>{dates}</Typography>
              </Stack>
            </Stack>

            <Typography sx={{ fontSize: "0.8rem", color: COLORS.textSecondary, lineHeight: 1.65, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", flexGrow: 1 }}>
              {description}
            </Typography>

            {/* Fee row */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pt: 1.2, borderTop: `1px solid ${COLORS.border}` }}>
              <Typography sx={{ fontSize: "0.68rem", color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: "0.08em" }}>Entry Fee</Typography>
              <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", color: isInviteOnly ? COLORS.gold : COLORS.textPrimary }}>
                {isInviteOnly ? "Invite Only" : formatCurrency(registrationFee)}
              </Typography>
            </Box>

            <Button
              variant="contained" color="primary" fullWidth
              disabled={isInviteOnly}
              onClick={() => setIsDialogOpen(true)}
              sx={{
                mt: "auto", py: 1.15, fontWeight: 700, fontSize: "0.85rem",
                ...(isMajor && !isInviteOnly && {
                  background: `linear-gradient(135deg, ${COLORS.green}, ${COLORS.greenLight})`,
                  boxShadow: `0 4px 20px ${COLORS.greenGlow}`,
                }),
                ...(isInviteOnly && {
                  bgcolor: COLORS.goldDim, color: COLORS.gold,
                  border: `1px solid ${COLORS.borderGold}`,
                  "&.Mui-disabled": { bgcolor: COLORS.goldDim, color: COLORS.gold },
                }),
              }}
            >
              {isInviteOnly ? "Invitation Only" : "Register Now"}
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      <RegistrationDialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)} tournamentName={name} registrationFee={registrationFee} />
    </>
  );
};
export default TournamentCard;