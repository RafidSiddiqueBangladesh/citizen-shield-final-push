import React from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { useLanguage } from "../../context/LanguageContext";

const Contractors: React.FC = () => {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} />
      <main className="max-w-6xl mx-auto py-12 px-4">
        <h1 className="text-2xl font-bold mb-4">{language === "bn" ? "কন্ট্রাক্টর ডিরেক্টরি" : "Contractor Directory"}</h1>
        <p className="text-muted-foreground mb-6">{language === "bn" ? "কন্ট্রাক্টর তালিকা এবং ফিল্টার" : "List, filter and view contractor profiles."}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 border rounded">{language === "bn" ? "কন্ট্রাক্টর কার্ড (প্লেসহোল্ডার)" : "Contractor card (placeholder)"}</div>
          <div className="p-4 border rounded">{language === "bn" ? "কন্ট্রাক্টর কার্ড (প্লেসহোল্ডার)" : "Contractor card (placeholder)"}</div>
        </div>
      </main>
      <Footer language={language} />
    </div>
  );
};

export default Contractors;
