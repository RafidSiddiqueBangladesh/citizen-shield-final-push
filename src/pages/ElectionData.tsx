import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const ElectionData = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");

  const content = {
    bn: {
      title: "নির্বাচনী ডেটা",
      results: "ফলাফল",
      voters: "ভোটার পরিসংখ্যান",
      history: "ঐতিহাসিক ডেটা",
      data: {
        results: [
          { id: "RES-2024-DHK", title: "ঢাকা সিটি নির্বাচন ২০২৪", desc: "ভোট শতাংশ ৬২%", badge: "সরকারি গেজেট" },
          { id: "RES-2024-CTG", title: "চট্টগ্রাম সিটি নির্বাচন ২০২৪", desc: "ভোট শতাংশ ৫৫%", badge: "ইসি নোটিস" },
        ],
        voters: [
          { id: "VOT-AGE", title: "বয়সভিত্তিক ভোটার", desc: "১৮-২৫: ২৮%", badge: "ইসি" },
          { id: "VOT-GEN", title: "লিঙ্গভিত্তিক ভোটার", desc: "নারী: ৪৯%", badge: "ইসি" },
        ],
        history: [
          { id: "HIS-2018", title: "জাতীয় নির্বাচন ২০১৮", desc: "ভোট শতাংশ ৭২%", badge: "গেজেট" },
          { id: "HIS-2014", title: "জাতীয় নির্বাচন ২০১৪", desc: "ভোট শতাংশ ৪০%", badge: "গেজেট" },
        ],
      },
    },
    en: {
      title: "Election Data",
      results: "Results",
      voters: "Voter Statistics",
      history: "Historical Data",
      data: {
        results: [
          { id: "RES-2024-DHK", title: "Dhaka City Election 2024", desc: "Turnout 62%", badge: "Govt Gazette" },
          { id: "RES-2024-CTG", title: "Chattogram City Election 2024", desc: "Turnout 55%", badge: "EC Notice" },
        ],
        voters: [
          { id: "VOT-AGE", title: "Voters by Age", desc: "18-25: 28%", badge: "EC" },
          { id: "VOT-GEN", title: "Voters by Gender", desc: "Women: 49%", badge: "EC" },
        ],
        history: [
          { id: "HIS-2018", title: "National Election 2018", desc: "Turnout 72%", badge: "Gazette" },
          { id: "HIS-2014", title: "National Election 2014", desc: "Turnout 40%", badge: "Gazette" },
        ],
      },
    },
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h1 className="text-4xl font-bold">{t.title}</h1>
          </div>
          <Tabs defaultValue="results" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="results">{t.results}</TabsTrigger>
              <TabsTrigger value="voters">{t.voters}</TabsTrigger>
              <TabsTrigger value="history">{t.history}</TabsTrigger>
            </TabsList>

            <TabsContent value="results" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.data.results.map((d: any) => (
                <Card key={d.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{d.title}</CardTitle>
                      <Badge>{d.badge}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{d.desc}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="voters" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.data.voters.map((d: any) => (
                <Card key={d.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{d.title}</CardTitle>
                      <Badge>{d.badge}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{d.desc}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="history" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.data.history.map((d: any) => (
                <Card key={d.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>{d.title}</CardTitle>
                      <Badge>{d.badge}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{d.desc}</CardDescription>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <Footer language={language} />
    </div>
  );
};

export default ElectionData;

