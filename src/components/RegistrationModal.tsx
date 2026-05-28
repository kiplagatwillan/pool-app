import React, { useState } from "react";
import {
  Dialog, DialogContent, Typography, Button,
  TextField, Box, Stack, CircularProgress,
  IconButton, Divider, Link, Grid, LinearProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS } from "../theme";

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
  onRegister: (data: {
    firstName: string; lastName: string; username: string;
    email: string; password: string;
  }) => void;
  isLoading: boolean;
  onSwitchToLogin?: () => void;
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "11px",
    backgroundColor: "rgba(255,255,255,0.03)",
    "& fieldset": { borderColor: COLORS.border },
    "&:hover fieldset": { borderColor: `rgba(11,132,87,0.5)` },
    "&.Mui-focused fieldset": { borderColor: COLORS.green, borderWidth: "1.5px" },
  },
  "& .MuiInputBase-input": { color: COLORS.textPrimary, fontSize: "0.875rem", py: "12px" },
  "& .MuiInputLabel-root": { color: COLORS.textSecondary, fontSize: "0.85rem" },
  "& .MuiInputLabel-root.Mui-focused": { color: COLORS.green },
  "& .MuiInputBase-input:-webkit-autofill": {
    WebkitBoxShadow: `0 0 0 100px ${COLORS.bg3} inset`,
    WebkitTextFillColor: COLORS.textPrimary,
  },
};

// Password strength meter
function getStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: "", color: COLORS.border };
  let score = 0;
  if (pw.length >= 6)  score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { score: (score / 5) * 100, label: "Weak",   color: "#ef4444" };
  if (score <= 2) return { score: (score / 5) * 100, label: "Fair",   color: COLORS.gold };
  if (score <= 3) return { score: (score / 5) * 100, label: "Good",   color: COLORS.greenLight };
  return               { score: (score / 5) * 100, label: "Strong", color: COLORS.green };
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({
  open, onClose, onRegister, isLoading, onSwitchToLogin,
}) => {
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", username: "", email: "", password: "",
  });
  const [showPw, setShowPw] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!formData.email || formData.password.length < 6) {
      alert("Please enter a valid email and a password of at least 6 characters.");
      return;
    }
    onRegister(formData);
  };

  const strength = getStrength(formData.password);

  const perks = [
    "Access to all tournament registrations",
    "Personalised gear recommendations",
    "Club directory & league tracking",
  ];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { m: 2 } }}>
      <Box component="form" onSubmit={handleSubmit}>
        {/* ── Header ──────────────────────────────────────────────────── */}
        <Box sx={{
          px: 3.5, pt: 3.5, pb: 2.5,
          background: `linear-gradient(160deg, rgba(11,132,87,0.1) 0%, rgba(201,168,76,0.04) 100%)`,
          borderBottom: `1px solid ${COLORS.border}`,
          display: "flex", alignItems: "flex-start", justifyContent: "space-between",
        }}>
          <Box>
            <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, mb: 1.5, px: 1.5, py: 0.5, borderRadius: "5px", border: `1px solid ${COLORS.borderGold}`, background: COLORS.goldDim }}>
              <Box sx={{ width: 5, height: 5, background: COLORS.gold, transform: "rotate(45deg)" }} />
              <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: COLORS.gold }}>
                Join the community
              </Typography>
            </Box>
            <Typography sx={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.55rem", fontWeight: 700, color: COLORS.textPrimary, lineHeight: 1.1 }}>
              Create Your Account
            </Typography>
            <Typography sx={{ fontSize: "0.78rem", color: COLORS.textSecondary, mt: 0.5 }}>
              Join 10,000+ players on the world's premier pool platform
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small"
            sx={{ color: COLORS.textMuted, mt: -0.5, ml: 1, flexShrink: 0, "&:hover": { color: COLORS.textPrimary, bgcolor: COLORS.glassHover } }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <DialogContent sx={{ bgcolor: COLORS.bg3, px: 3.5, py: 3 }}>
          <Grid container spacing={2}>
            {/* Name row */}
            <Grid item xs={6}>
              <TextField label="First Name" name="firstName" fullWidth value={formData.firstName} onChange={handleChange} disabled={isLoading} required sx={fieldSx} />
            </Grid>
            <Grid item xs={6}>
              <TextField label="Last Name"  name="lastName"  fullWidth value={formData.lastName}  onChange={handleChange} disabled={isLoading} sx={fieldSx} />
            </Grid>

            {/* Username */}
            <Grid item xs={12}>
              <TextField
                label="Username"
                name="username"
                fullWidth
                value={formData.username}
                onChange={handleChange}
                disabled={isLoading}
                sx={fieldSx}
                InputProps={{
                  startAdornment: (
                    <Typography sx={{ color: COLORS.textMuted, fontSize: "0.9rem", mr: 0.5, userSelect: "none" }}>@</Typography>
                  ),
                }}
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12}>
              <TextField label="Email Address" name="email" type="email" fullWidth value={formData.email} onChange={handleChange} disabled={isLoading} required sx={fieldSx} />
            </Grid>

            {/* Password + strength */}
            <Grid item xs={12}>
              <TextField
                label="Password (min 6 characters)"
                name="password"
                type={showPw ? "text" : "password"}
                fullWidth
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                required
                sx={fieldSx}
                InputProps={{
                  endAdornment: (
                    <IconButton size="small" onClick={() => setShowPw(!showPw)}
                      sx={{ color: COLORS.textMuted, "&:hover": { color: COLORS.textSecondary } }}>
                      {showPw ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                    </IconButton>
                  ),
                }}
              />
              {/* Strength bar */}
              <AnimatePresence>
                {formData.password && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
                    <Box sx={{ mt: 1, display: "flex", alignItems: "center", gap: 1.5 }}>
                      <LinearProgress
                        variant="determinate"
                        value={strength.score}
                        sx={{
                          flex: 1, height: 4, borderRadius: 2,
                          bgcolor: COLORS.border,
                          "& .MuiLinearProgress-bar": { bgcolor: strength.color, borderRadius: 2, transition: "all 0.4s ease" },
                        }}
                      />
                      <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, color: strength.color, minWidth: 42 }}>
                        {strength.label}
                      </Typography>
                    </Box>
                  </motion.div>
                )}
              </AnimatePresence>
            </Grid>
          </Grid>

          {/* Perks list */}
          <Box sx={{ mt: 3, p: 2, borderRadius: "12px", background: COLORS.greenDim, border: `1px solid rgba(11,132,87,0.2)` }}>
            <Typography sx={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: COLORS.green, mb: 1.2 }}>
              What you unlock
            </Typography>
            <Stack spacing={0.8}>
              {perks.map((perk) => (
                <Stack key={perk} direction="row" alignItems="center" spacing={1}>
                  <CheckCircleOutlineIcon sx={{ fontSize: 14, color: COLORS.green, flexShrink: 0 }} />
                  <Typography sx={{ fontSize: "0.78rem", color: COLORS.textSecondary }}>{perk}</Typography>
                </Stack>
              ))}
            </Stack>
          </Box>

          {/* Loading */}
          <AnimatePresence>
            {isLoading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, py: 2 }}>
                  <CircularProgress size={18} sx={{ color: COLORS.green }} />
                  <Typography sx={{ fontSize: "0.8rem", color: COLORS.textSecondary }}>Creating your account…</Typography>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>

        {/* ── Actions ─────────────────────────────────────────────────── */}
        <Box sx={{
          px: 3.5, py: 2.5, bgcolor: COLORS.bg3,
          borderTop: `1px solid ${COLORS.border}`,
          display: "flex", flexDirection: "column", gap: 1.5,
        }}>
          <Button
            type="submit"
            variant="contained" color="primary" fullWidth
            disabled={isLoading}
            sx={{ py: 1.4, fontSize: "0.92rem", fontWeight: 700, boxShadow: `0 4px 20px ${COLORS.greenGlow}` }}
          >
            {isLoading ? "Creating account…" : "Create Account — Join Poolly"}
          </Button>

          <Divider sx={{ borderColor: COLORS.border }}>
            <Typography sx={{ fontSize: "0.7rem", color: COLORS.textMuted, px: 1 }}>already a member?</Typography>
          </Divider>

          <Typography sx={{ textAlign: "center", fontSize: "0.82rem", color: COLORS.textSecondary }}>
            <Link
              component="button" type="button"
              onClick={onSwitchToLogin}
              underline="hover"
              sx={{ color: COLORS.green, fontWeight: 700, fontSize: "0.82rem", cursor: "pointer", border: "none", background: "none", p: 0 }}
            >
              Sign in to your account
            </Link>
          </Typography>

          <Typography sx={{ textAlign: "center", fontSize: "0.68rem", color: COLORS.textMuted, lineHeight: 1.5 }}>
            By joining, you agree to our{" "}
            <Link href="#" underline="hover" sx={{ color: COLORS.textMuted }}>Terms of Service</Link>
            {" "}and{" "}
            <Link href="#" underline="hover" sx={{ color: COLORS.textMuted }}>Privacy Policy</Link>.
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
};

export default RegistrationModal;
