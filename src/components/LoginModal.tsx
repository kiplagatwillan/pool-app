import React, { useState } from "react";
import {
  Dialog, DialogContent, Typography, Button,
  TextField, Box, Stack, CircularProgress,
  IconButton, Divider, Link,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { motion, AnimatePresence } from "framer-motion";
import { COLORS } from "../theme";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (data: { identifier: string; password: string }) => void;
  isLoading: boolean;
  onSwitchToRegister: () => void;
  showToast: (message: string) => void;
}

// Pool ball SVG mark
const EightBall = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <circle cx="22" cy="22" r="21" fill={COLORS.bg0} stroke={COLORS.glassBorder} strokeWidth="1" />
    <circle cx="22" cy="22" r="14" fill="#111" />
    <circle cx="22" cy="22" r="6" fill="white" />
    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle"
      fontSize="7" fontWeight="900" fontFamily="DM Sans, sans-serif" fill="#111">8</text>
    <ellipse cx="16" cy="15" rx="4" ry="2.5" fill="white" opacity="0.12" />
  </svg>
);

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "11px",
    backgroundColor: "rgba(255,255,255,0.03)",
    "& fieldset": { borderColor: COLORS.border },
    "&:hover fieldset": { borderColor: `rgba(11,132,87,0.5)` },
    "&.Mui-focused fieldset": { borderColor: COLORS.green, borderWidth: "1.5px" },
  },
  "& .MuiInputBase-input": { color: COLORS.textPrimary, fontSize: "0.9rem", py: "13px" },
  "& .MuiInputLabel-root": { color: COLORS.textSecondary, fontSize: "0.875rem" },
  "& .MuiInputLabel-root.Mui-focused": { color: COLORS.green },
  "& .MuiInputBase-input:-webkit-autofill": {
    WebkitBoxShadow: `0 0 0 100px ${COLORS.bg3} inset`,
    WebkitTextFillColor: COLORS.textPrimary,
  },
};

const LoginModal: React.FC<LoginModalProps> = ({
  open, onClose, onLogin, isLoading, onSwitchToRegister, showToast,
}) => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!identifier || !password) {
      showToast("Please enter your email/username and password.");
      return;
    }
    onLogin({ identifier, password });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      TransitionComponent={motion.div as any}
      PaperProps={{ sx: { m: 2 } }}
    >
      <Box component="form" onSubmit={handleSubmit}>
        {/* ── Header ──────────────────────────────────────────────────── */}
        <Box sx={{
          px: 3.5, pt: 3.5, pb: 2.5,
          background: `linear-gradient(160deg, rgba(11,132,87,0.1) 0%, rgba(201,168,76,0.04) 100%)`,
          borderBottom: `1px solid ${COLORS.border}`,
          display: "flex", alignItems: "flex-start", justifyContent: "space-between",
        }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <EightBall />
            <Box>
              <Typography sx={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.55rem", fontWeight: 700, color: COLORS.textPrimary, lineHeight: 1.1,
              }}>
                Welcome Back
              </Typography>
              <Typography sx={{ fontSize: "0.78rem", color: COLORS.textSecondary, mt: 0.4 }}>
                Sign in to your Poolly account
              </Typography>
            </Box>
          </Stack>
          <IconButton onClick={onClose} size="small"
            sx={{ color: COLORS.textMuted, mt: -0.5, "&:hover": { color: COLORS.textPrimary, bgcolor: COLORS.glassHover } }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* ── Fields ──────────────────────────────────────────────────── */}
        <DialogContent sx={{ bgcolor: COLORS.bg3, px: 3.5, py: 3 }}>
          <Stack spacing={2}>
            <TextField
              autoFocus
              label="Email or Username"
              type="text"
              fullWidth
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              disabled={isLoading}
              sx={fieldSx}
            />
            <TextField
              label="Password"
              type={showPw ? "text" : "password"}
              fullWidth
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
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

            {/* Forgot password */}
            <Box sx={{ textAlign: "right", mt: -0.5 }}>
              <Link href="#" underline="hover" sx={{ fontSize: "0.75rem", color: COLORS.textMuted, "&:hover": { color: COLORS.green } }}>
                Forgot password?
              </Link>
            </Box>

            {/* Loading */}
            <AnimatePresence>
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.5, py: 1 }}>
                    <CircularProgress size={18} sx={{ color: COLORS.green }} />
                    <Typography sx={{ fontSize: "0.8rem", color: COLORS.textSecondary }}>Signing you in…</Typography>
                  </Box>
                </motion.div>
              )}
            </AnimatePresence>
          </Stack>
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
            {isLoading ? "Signing in…" : "Sign In"}
          </Button>

          <Divider sx={{ borderColor: COLORS.border }}>
            <Typography sx={{ fontSize: "0.7rem", color: COLORS.textMuted, px: 1 }}>or</Typography>
          </Divider>

          <Typography sx={{ textAlign: "center", fontSize: "0.82rem", color: COLORS.textSecondary }}>
            Don't have an account?{" "}
            <Link component="button" type="button" onClick={onSwitchToRegister}
              underline="hover"
              sx={{ color: COLORS.green, fontWeight: 700, fontSize: "0.82rem", cursor: "pointer", border: "none", background: "none", p: 0 }}>
              Join Poolly
            </Link>
          </Typography>
        </Box>
      </Box>
    </Dialog>
  );
};

export default LoginModal;
