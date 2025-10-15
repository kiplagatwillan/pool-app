import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Products from "./pages/Products";
import Tournaments from "./pages/Tournaments";
import GameRulesPage from "./pages/GameRulesPage"; // Import the new rules page
import NavBar from "./components/NavBar";
import GameTypes from "./components/GameTypes"; // Import GameTypes to include it in the layout
import { Box } from "@mui/system";

// Placeholder components to satisfy routing requirements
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
  return (
    <Box sx={{ backgroundColor: "#080808" }}>
      <NavBar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/products" element={<Products />} />
        <Route path="/tournaments" element={<Tournaments />} />
        <Route path="/clubs" element={<Clubs />} />
        <Route path="/login" element={<Login />} />

        {/* ADDED: The new route for displaying rules */}
        <Route path="/rules/:gameNameSlug" element={<GameRulesPage />} />

        {/* If Landing is your main page, GameTypes should likely be rendered inside it or here if standalone */}
        {/* For demonstration, we'll assume GameTypes is part of the Landing page, or you can add a separate route for it if needed */}
      </Routes>
      {/* If GameTypes is meant to be visible on the Landing page, ensure Landing renders it */}
      {/* <GameTypes /> */}
    </Box>
  );
}
