import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Globe, Languages } from "lucide-react";

const LocalizedAccess = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");

  const content = {
    bn: {
      title: "তথ্য প্রবেশাধিকারের জন্য স্থানীয়করণ প্ল্যাটফর্ম",
      desc: "বাংলা ও ইংরেজিতে সম্পূর্ণ প্ল্যাটফর্ম – সকলের জন্য অ্যাক্সেসযোগ্য",
      support: "২টি ভাষা সমর্থিত",
      items: [
        "বাংলা তথ্য ভান্ডার",
        "সহজ ভাষায় সরকারি তথ্য",
        "ডিজিটাল সমতা নিশ্চিতকরণ",
      ],
    },
    en: {
      title: "Localized Information Access Platform",
      desc: "Fully accessible platform in Bangla & English",
      support: "2 languages supported",
      items: [
        "Bangla-first information access",
        "Simplified civic information",
        "Inclusive digital access",
      ],
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />

      <section className="py-12 px-4 max-w-6xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" /> {t.title}
            </CardTitle>
            <CardDescription>{t.desc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Languages className="h-4 w-4" /> {t.support}
            </div>
            <ul className="list-disc ml-5 space-y-2">
              {t.items.map((i, idx) => (
                <li key={idx}>{i}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default LocalizedAccess;
