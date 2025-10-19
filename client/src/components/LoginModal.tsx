import React, { useState } from "react";
import {
  Button,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
  CircularProgress,
  Box,
  Link,
  Stack,
} from "@mui/material";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
  onLogin: (data: { identifier: string; password: string }) => void;
  isLoading: boolean;
  onSwitchToRegister: () => void;
  showToast: (message: string) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({
  open,
  onClose,
  onLogin,
  isLoading,
  onSwitchToRegister,
  showToast,
}) => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (!identifier || !password) {
      showToast("Please enter both email/username and password.");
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
          Sign In to Poolly
        </Typography>
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 2, color: "#ccc" }}>
          Sign in to access your profile and track your tournament progress.
        </Typography>
        <Stack spacing={2} component="form" noValidate autoComplete="off">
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
            <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
              <CircularProgress color="primary" size={24} />
            </Box>
          )}
        </Stack>
        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 3, color: "#b3b3b3" }}
        >
          Don't have an account?{" "}
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onSwitchToRegister();
            }}
            color="primary.main"
            sx={{ fontWeight: 600, cursor: "pointer" }}
          >
            Register here.
          </Link>
        </Typography>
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
