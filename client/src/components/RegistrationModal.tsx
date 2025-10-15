import React, { useState } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  Grid,
  CircularProgress, // Added for Spinner
  Box, // Added for Spinner
} from "@mui/material";

interface RegistrationModalProps {
  open: boolean;
  onClose: () => void;
  onRegister: (data: any) => void; // Handler passed from Landing
  isLoading: boolean; // Loading state passed from Landing
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({
  open,
  onClose,
  onRegister,
  isLoading,
}) => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // Basic client-side validation
    if (!formData.email || formData.password.length < 6) {
      alert(
        "Please enter a valid email and a password of at least 6 characters."
      );
      return;
    }
    // Call the async handler passed from the parent
    onRegister(formData);
    // Note: onClose should happen after successful registration within the onRegister handler.
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: { bgcolor: "#1a1a1a", color: "white", borderRadius: "1rem" },
      }}
    >
      <DialogTitle>
        <Typography
          variant="h5"
          sx={{ color: "primary.main", fontWeight: 700 }}
        >
          Join Poolly!
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 2, color: "#ccc" }}>
          Create your account to unlock exclusive features and gear.
        </Typography>
        <Grid container spacing={2}>
          {/* ... (First Name, Last Name, Username, Email, Password TextFields remain the same) ... */}
          <Grid item xs={6}>
            <TextField
              autoFocus
              margin="dense"
              name="firstName"
              label="First Name"
              type="text"
              fullWidth
              variant="filled"
              value={formData.firstName}
              onChange={handleChange}
              disabled={isLoading}
              sx={{
                input: { color: "white" },
                "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
              }}
              InputLabelProps={{ style: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              margin="dense"
              name="lastName"
              label="Last Name"
              type="text"
              fullWidth
              variant="filled"
              value={formData.lastName}
              onChange={handleChange}
              disabled={isLoading}
              sx={{
                input: { color: "white" },
                "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
              }}
              InputLabelProps={{ style: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              margin="dense"
              name="username"
              label="Username"
              type="text"
              fullWidth
              variant="filled"
              value={formData.username}
              onChange={handleChange}
              disabled={isLoading}
              sx={{
                input: { color: "white" },
                "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
              }}
              InputLabelProps={{ style: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              margin="dense"
              name="email"
              label="Email"
              type="email"
              fullWidth
              variant="filled"
              value={formData.email}
              onChange={handleChange}
              disabled={isLoading}
              sx={{
                input: { color: "white" },
                "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
              }}
              InputLabelProps={{ style: { color: "#ccc" } }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              margin="dense"
              name="password"
              label="Password (min 6 chars)"
              type="password"
              fullWidth
              variant="filled"
              value={formData.password}
              onChange={handleChange}
              disabled={isLoading}
              sx={{
                input: { color: "white" },
                "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
              }}
              InputLabelProps={{ style: { color: "#ccc" } }}
            />
          </Grid>
        </Grid>
        {isLoading && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
            <CircularProgress color="primary" size={24} />
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} sx={{ color: "#ccc" }} disabled={isLoading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          disabled={isLoading}
        >
          Register
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default RegistrationModal;
