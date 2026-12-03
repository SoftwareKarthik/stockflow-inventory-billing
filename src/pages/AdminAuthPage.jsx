import { useState } from "react";
import LandingNavbar from "../components/landing/LandingNavbar";
import LandingHero from "../components/landing/LandingHero";
import GstShowcaseSection from "../components/landing/GstShowcaseSection";
import BusinessFeaturesSection from "../components/landing/BusinessFeaturesSection";
import WelcomeCtaFooter from "../components/landing/WelcomeCtaFooter";
import AuthModal from "../components/landing/AuthModal";

export default function AdminAuthPage({ onAuthSuccess, onStaffAuthSuccess }) {
  const [authModal, setAuthModal] = useState({ open: false, mode: "login" });

  const openAuth = (mode) => setAuthModal({ open: true, mode });

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      <LandingNavbar onOpenAuth={openAuth} />
      <LandingHero onOpenAuth={openAuth} />
      <GstShowcaseSection />
      <BusinessFeaturesSection onOpenAuth={openAuth} />
      <WelcomeCtaFooter onOpenAuth={openAuth} />

      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
        onAuthSuccess={onAuthSuccess}
        onStaffAuthSuccess={onStaffAuthSuccess}
      />
    </div>
  );
}