import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import HelplineSection from "@/components/HelplineSection";

const Helplines = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />
      <HelplineSection language={language} />
      <Footer language={language} />
    </div>
  );
};

export default Helplines;

