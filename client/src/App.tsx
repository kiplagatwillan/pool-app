import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Products from "./pages/Products";
import Tournaments from "./pages/Tournaments";
import GameRulesPage from "./pages/GameRulesPage";
import NavBar from "./components/NavBar";
import GameTypes from "./components/GameTypes";
import { Box } from "@mui/system";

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
      <NavBar
        onScrollToGameTypes={function (): void {
          throw new Error("Function not implemented.");
        }}
        onScrollToProducts={function (): void {
          throw new Error("Function not implemented.");
        }}
        onScrollToTournaments={function (): void {
          throw new Error("Function not implemented.");
        }}
        onScrollToClubs={function (): void {
          throw new Error("Function not implemented.");
        }}
        onLoginClick={function (): void {
          throw new Error("Function not implemented.");
        }}
        onRegisterClick={function (): void {
          throw new Error("Function not implemented.");
        }}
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
