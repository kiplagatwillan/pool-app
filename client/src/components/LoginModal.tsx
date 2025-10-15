import React, { useState } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  CircularProgress, // Added for Spinner
  Box, // Added for Spinner
} from "@mui/material";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (data: { identifier: string; password: string }) => void; // Handler passed from Landing
  isLoading: boolean; // Loading state passed from Landing
}

const LoginModal: React.FC<LoginModalProps> = ({
  open,
  onClose,
  onLogin,
  isLoading,
}) => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!identifier || !password) {
      alert("Please enter both email/username and password.");
      return;
    }
    onLogin({ identifier, password });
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
          Welcome Back
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 2, color: "#ccc" }}>
          Sign in to access your profile and track your tournament progress.
        </Typography>
        <TextField
          autoFocus
          margin="dense"
          label="Email or Username"
          type="text"
          fullWidth
          variant="filled"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          disabled={isLoading}
          sx={{
            input: { color: "white" },
            "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
          }}
          InputLabelProps={{ style: { color: "#ccc" } }}
        />
        <TextField
          margin="dense"
          label="Password"
          type="password"
          fullWidth
          variant="filled"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          sx={{
            input: { color: "white" },
            "& .MuiFilledInput-root": { bgcolor: "#2a2a2a" },
          }}
          InputLabelProps={{ style: { color: "#ccc" } }}
        />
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
          Login
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default LoginModal;
