import { Routes, Route, useNavigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Products from "./pages/Products";
import Tournaments from "./pages/Tournaments";
import GameRulesPage from "./pages/GameRulesPage";
import NavBar from "./components/NavBar";
import { Box } from "@mui/material";

const Clubs = () => (
  <div style={{ padding: "50px", backgroundColor: "#080808", color: "white" }}>
    Clubs Page Content
  </div>
);

const Login = () => (
  <div style={{ padding: "50px", backgroundColor: "#080808", color: "white" }}>
    Login Page Content
  </div>
);

export default function App() {
  const navigate = useNavigate();

  return (
    <Box sx={{ backgroundColor: "#080808", minHeight: "100vh" }}>
      <NavBar
        onScrollToGameTypes={() => navigate("/")}
        onScrollToProducts={() => navigate("/products")}
        onScrollToTournaments={() => navigate("/tournaments")}
        onScrollToClubs={() => navigate("/clubs")}
        onLoginClick={() => navigate("/login")}
        onRegisterClick={() => navigate("/register")}
      />

      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/products" element={<Products />} />
        <Route path="/tournaments" element={<Tournaments />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/login" element={<Login />} />

        <Route path="/rules/:gameNameSlug" element={<GameRulesPage />} />
      </Routes>
    </Box>
  );
}