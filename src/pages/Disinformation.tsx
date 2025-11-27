import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import DisinformationMonitor from "@/components/DisinformationMonitor";

const Disinformation = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />
      <DisinformationMonitor language={language} />
      <Footer language={language} />
    </div>
  );
};

export default Disinformation;

