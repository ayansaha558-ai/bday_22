import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { loadTracks } from "../../config/audioManager";
import { music } from "../constants/content";
import CoverPage from "../../features/cover/ui/pages/CoverPage";
import GreetingPage from "../../features/greeting/ui/pages/GreetingPage";
import WishesPage from "../../features/wishes/ui/pages/WishesPage";
import LoginPage from "../../features/login-gag/ui/pages/LoginPage";
import CakePage from "../../features/cake/ui/pages/CakePage";
import FinalePage from "../../features/finale/ui/pages/FinalePage";

// Tracks app-load pe hi ready (sirf cover pe nahi) — taaki kisi bhi page pe
// seedha aao (dev HMR, direct URL) tab bhi uska music ready ho. Module-level
// isliye ki ye har page ke mount-effect se pehle chale.
loadTracks(music);

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.02 }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
      >
        <Routes location={location}>
          <Route path="/" element={<CoverPage />} />
          <Route path="/greeting" element={<GreetingPage />} />
          <Route path="/wishes" element={<WishesPage />} />
          <Route path="/unlock" element={<LoginPage />} />
          <Route path="/cake" element={<CakePage />} />
          <Route path="/finale" element={<FinalePage />} />
          <Route path="*" element={<CoverPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
