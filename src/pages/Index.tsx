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

const Index = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    // Apply theme to document
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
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
