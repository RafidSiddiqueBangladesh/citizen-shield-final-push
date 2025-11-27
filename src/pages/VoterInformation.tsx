import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CheckCircle, Map } from "lucide-react";

const VoterInformation = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");

  const content = {
    bn: {
      title: "ভোটার সাক্ষরতা ও নির্বাচন তথ্য স্বচ্ছতা",
      desc: "নির্বাচন প্রক্রিয়া, ভোটার অধিকার ও প্রার্থী তথ্য",
      coverage: "৬৪টি জেলায় কভারেজ",
      items: [
        "ভোটার নিবন্ধন প্রক্রিয়া",
        "ভোট দেওয়ার নিয়ম",
        "প্রার্থীর তথ্য যাচাই",
      ],
    },
    en: {
      title: "Voter Literacy & Election Transparency",
      desc: "Election process, voter rights & candidate information",
      coverage: "Coverage in all 64 districts",
      items: [
        "Voter registration process",
        "How voting works",
        "Candidate background information",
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
              <CheckCircle className="h-5 w-5" /> {t.title}
            </CardTitle>
            <CardDescription>{t.desc}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Map className="h-4 w-4" /> {t.coverage}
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

export default VoterInformation;
