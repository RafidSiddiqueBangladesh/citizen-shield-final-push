import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import EnhancedFeaturesSection from "@/components/EnhancedFeaturesSection";
import FactCheckShowcase from "@/components/FactCheckShowcase";
import DistrictRanking from "@/components/DistrictRanking";
import HelplineSection from "@/components/HelplineSection";
import DigitalLiteracy from "@/components/DigitalLiteracy";
import DisinformationMonitor from "@/components/DisinformationMonitor";
import MediaAccountability from "@/components/MediaAccountability";
import SocialMediaWidget from "@/components/SocialMediaWidget";
import RAGChatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";

export type Language = "bn" | "en";

const Index = () => {
  const [language, setLanguage] = useState<Language>("bn");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // Apply theme class to <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "bn" ? "en" : "bn"));
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Language & Theme toggles */}
      <LanguageToggle language={language} onToggle={toggleLanguage} />
      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      {/* All components receive language as a prop */}
      <Navigation language={language} />
      <Hero language={language} />
      <EnhancedFeaturesSection language={language} />
      <SocialMediaWidget language={language} />
      <DisinformationMonitor language={language} />
      <FactCheckShowcase language={language} />
      <DistrictRanking language={language} />
      <DigitalLiteracy language={language} />
      <MediaAccountability language={language} />
      <HelplineSection language={language} />
      <RAGChatbot language={language} />
      <Footer language={language} />
    </div>
  );
};

export default Index;
