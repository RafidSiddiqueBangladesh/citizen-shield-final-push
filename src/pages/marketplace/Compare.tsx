import React from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { useLanguage } from "../../context/LanguageContext";

const Compare: React.FC = () => {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} />
      <main className="max-w-6xl mx-auto py-12 px-4">
        <h1 className="text-2xl font-bold mb-4">{language === "bn" ? "কন্ট্রাক্টর তুলনা" : "Compare Contractors"}</h1>
        <p className="text-muted-foreground mb-6">{language === "bn" ? "৩ জন কন্ট্রাক্টরের পার্ফরম্যান্স তুলনা করুন" : "Compare up to 3 contractors side-by-side."}</p>

        <div className="p-4 border rounded">{language === "bn" ? "তুলনা টেবিল (প্লেসহোল্ডার)" : "Comparison table (placeholder)"}</div>
      </main>
      <Footer language={language} />
    </div>
  );
};

export default Compare;
