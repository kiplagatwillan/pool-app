import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import theme, { COLORS } from "./theme";
import Landing    from "./pages/Landing";
import Products   from "./pages/Products";
import Tournaments from "./pages/Tournaments";
import GameRulesPage from "./pages/GameRulesPage";
import NavBar          from "./components/NavBar";
import LoginModal      from "./components/LoginModal";
import RegistrationModal from "./components/RegistrationModal";
import "./App.css";


const Clubs = () => (
  <Box sx={{ pt: 14, px: 4, minHeight: "100vh", bgcolor: COLORS.bg1, color: COLORS.textPrimary }}>
    <p>Clubs — Coming Soon</p>
  </Box>
);


function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: y, behavior: "smooth" });
  }
}


export default function App() {
  const navigate = useNavigate();


  const [loginOpen,    setLoginOpen]    = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [authLoading,  setAuthLoading]  = useState(false);

  const openLogin    = () => { setRegisterOpen(false); setLoginOpen(true);    };
  const openRegister = () => { setLoginOpen(false);    setRegisterOpen(true); };

  const handleLogin = async (data: { identifier: string; password: string }) => {
    setAuthLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setAuthLoading(false);
    if (data.password.length < 6) {
      alert("Login failed — password must be 6+ characters.");
    } else {
      alert(`Welcome back, ${data.identifier}! 👋`);
      setLoginOpen(false);
    }
  };

  const handleRegister = async (data: {
    firstName: string; lastName: string; username: string; email: string; password: string;
  }) => {
    setAuthLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setAuthLoading(false);
    if (data.password.length < 6) {
      alert("Password must be at least 6 characters.");
    } else {
      alert(`Welcome, ${data.username}! Check your inbox 📧`);
      setRegisterOpen(false);
    }
  };

 
  const goHomeAndScroll = (id: string) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollToId(id), 150);
    } else {
      scrollToId(id);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ backgroundColor: COLORS.bg1, minHeight: "100vh" }}>

        
        <NavBar
          onScrollToGameTypes={()    => goHomeAndScroll("section-game-types")}
          onScrollToProducts={()     => goHomeAndScroll("section-products")}
          onScrollToTournaments={()  => goHomeAndScroll("section-tournaments")}
          onScrollToClubs={()        => goHomeAndScroll("section-clubs")}
          onLoginClick={openLogin}
          onRegisterClick={openRegister}
        />

       
        <LoginModal
          open={loginOpen}
          onClose={() => setLoginOpen(false)}
          onLogin={handleLogin}
          isLoading={authLoading}
          onSwitchToRegister={openRegister}
          showToast={(msg) => alert(msg)}
        />
        <RegistrationModal
          open={registerOpen}
          onClose={() => setRegisterOpen(false)}
          onRegister={handleRegister}
          isLoading={authLoading}
          onSwitchToLogin={openLogin}
        />

       
        <Routes>
          <Route path="/"                    element={<Landing />} />
          <Route path="/products"            element={<Products />} />
          <Route path="/tournaments"         element={<Tournaments {...({} as any)} />} />
          <Route path="/clubs"               element={<Clubs />} />
          <Route path="/rules/:gameNameSlug" element={<GameRulesPage />} />
        </Routes>

      </Box>
    </ThemeProvider>
  );
}
