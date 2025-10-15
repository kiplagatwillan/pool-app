// src/components/TournamentCard.tsx
import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  useTheme,
  useMediaQuery,
  Grid, // Added Grid for better form layout
} from "@mui/material";
import { motion } from "framer-motion";

// Define the type based on the data in Landing.tsx
type TournamentProps = {
  name: string;
  location: string;
  dates: string;
  prizePool: number;
  gameType: string;
  registrationFee: number;
  description: string;
};

// --- Registration Dialog Component (Incorporating ALL requested fields + Password) ---
const RegistrationDialog: React.FC<{
  open: boolean;
  onClose: () => void;
  tournamentName: string;
  registrationFee: number;
}> = ({ open, onClose, tournamentName, registrationFee }) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "", // (Gmail)
    country: "",
    stateRegion: "",
    password: "", // NEW REQUIRED FIELD
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Simple validation check
    if (
      !formData.firstName ||
      !formData.email ||
      !formData.password ||
      !formData.country
    ) {
      alert(
        "Please fill in all required fields (Name, Email, Password, Country)."
      );
      return;
    }

    // Simulate successful registration
    console.log("Registration Data:", { tournamentName, ...formData });
    alert(
      `Successfully submitted registration for ${tournamentName}! Fee: ${formatCurrency(
        registrationFee
      )}`
    );
    onClose();
  };

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const inputStyle = {
    input: { color: "white" },
    "& .MuiOutlinedInput-root": {
      "& fieldset": { borderColor: "#444" },
      "&:hover fieldset": { borderColor: "primary.main" },
    },
  };
  const labelStyle = { style: { color: "#ccc" } };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      maxWidth="xs"
      fullWidth
    >
      <Box component="form" onSubmit={handleSubmit}>
        <DialogTitle
          sx={{
            bgcolor: "#1e1e1e",
            color: "primary.main",
            borderBottom: "1px solid #333",
          }}
        >
          Register for: {tournamentName}
        </DialogTitle>
        <DialogContent sx={{ bgcolor: "#252525", color: "#fff", pt: 2 }}>
          {/* Registration Fee Box */}
          <Box
            sx={{
              p: 2,
              mb: 3,
              bgcolor: "rgba(255,255,0,0.1)",
              borderRadius: 1,
              border: "1px dashed #ffc107",
            }}
          >
            <Typography variant="h6" fontWeight={700} color="#ffc107">
              Registration Fee: {formatCurrency(registrationFee)}
            </Typography>
            <Typography variant="caption" color="#ccc">
              Payment required to secure your spot.
            </Typography>
          </Box>

          {/* Form Fields */}
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField
                label="First Name"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Last Name"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Email (Gmail)"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
            {/* --- ADDED PASSWORD FIELD --- */}
            <Grid item xs={12}>
              <TextField
                label="Password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="Country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
            <Grid item xs={6}>
              <TextField
                label="State / Region"
                name="stateRegion"
                value={formData.stateRegion}
                onChange={handleChange}
                fullWidth
                InputLabelProps={labelStyle}
                sx={inputStyle}
                size="small"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ bgcolor: "#1e1e1e" }}>
          <Button
            onClick={onClose}
            variant="outlined"
            sx={{ color: "text.secondary", borderColor: "#444" }}
          >
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Pay & Register
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

// --- Tournament Card Component (Styling and Height Reduction) ---
export const TournamentCard: React.FC<TournamentProps> = ({
  name,
  location,
  dates,
  prizePool,
  gameType,
  registrationFee,
  description,
}) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Height Reduction: Reduced padding and font sizes slightly
  const reducedContentHeight = "120px"; // Adjusted for 10% reduction effect

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      <motion.div
        whileHover={{
          scale: 1.02,
          boxShadow: "0 10px 40px rgba(11,132,87,0.8)", // Nice box shadow
        }}
        transition={{ type: "spring", stiffness: 200 }}
        style={{ height: "100%" }}
      >
        <Card
          sx={{
            backgroundColor: "#202020",
            color: "#fff",
            borderRadius: "1rem",
            overflow: "hidden",
            boxShadow: "0 4px 15px rgba(0,0,0,0.6)",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <CardContent
            sx={{
              flexGrow: 1,
              p: 3,
            }}
          >
            <Typography
              variant="h6"
              fontWeight={800}
              color="primary.main"
              mb={0.5}
            >
              {name}
            </Typography>
            <Typography variant="caption" color="#b3b3b3" mb={1}>
              {dates} | {location}
            </Typography>

            <Stack
              direction="row"
              spacing={2}
              alignItems="center"
              justifyContent="space-between"
              sx={{ my: 1 }}
            >
              <Box>
                <Typography
                  variant="body2"
                  sx={{ color: "#FDCB58", fontWeight: 600 }}
                >
                  Game: {gameType}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#FDCB58", fontWeight: 600 }}
                >
                  Fee: $
                  {registrationFee === 0
                    ? "Invitation Only"
                    : registrationFee.toFixed(2)}
                </Typography>
              </Box>
              <Typography variant="h6" color="#fff" fontWeight={800}>
                {formatCurrency(prizePool)}
              </Typography>
            </Stack>

            <Box
              sx={{
                height: reducedContentHeight, // Enforce height limit
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 5, // Adjusted line clamp for 10% height reduction
                WebkitBoxOrient: "vertical",
                mb: 2,
              }}
            >
              <Typography variant="body2" color="#b3b3b3">
                {description}
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() => setIsDialogOpen(true)}
              sx={{
                mt: 1,
                borderRadius: "2rem",
                fontWeight: 700,
              }}
            >
              Register Now
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Registration Dialog */}
      <RegistrationDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        tournamentName={name}
        registrationFee={registrationFee}
      />
    </>
  );
};
