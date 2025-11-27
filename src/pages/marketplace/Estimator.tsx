import React from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import { useLanguage } from "../../context/LanguageContext";

const Estimator: React.FC = () => {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} />
      <main className="max-w-6xl mx-auto py-12 px-4">
        <h1 className="text-2xl font-bold mb-4">{language === "bn" ? "প্রজেক্ট কস্ট এসটিমেটর" : "Project Cost Estimator"}</h1>
        <p className="text-muted-foreground mb-6">{language === "bn" ? "ওয়ার্ক টাইপ সিলেক্ট করে কস্ট রেঞ্জ দেখুন" : "Select a work type to get a price range."}</p>

        <div className="p-4 border rounded">{language === "bn" ? "এস্টিমেটর UI (প্লেসহোল্ডার)" : "Estimator UI (placeholder)"}</div>
      </main>
      <Footer language={language} />
    </div>
  );
};

export default Estimator;
