import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, CheckCircle2, AlertTriangle, Upload, Search, Shield, Clock } from "lucide-react";

const EvidenceReviewer = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [query, setQuery] = useState("");

  const content = {
    bn: {
      title: "প্রমাণ পর্যালোচনা কেন্দ্র",
      subtitle: "জমা দেওয়া প্রমাণ যাচাই ও মূল্যায়ন",
      pending: "অপেক্ষমাণ",
      reviewed: "পর্যালোচিত",
      guidelines: "নির্দেশিকা",
      search: "প্রমাণ খুঁজুন...",
      upload: "প্রমাণ আপলোড",
      source: "সূত্র",
      status: "অবস্থা",
      verified: "যাচাইকৃত",
      needsAttention: "অতিরিক্ত যাচাই প্রয়োজন",
      submit: "জমা দিন",
    },
    en: {
      title: "Evidence Review Center",
      subtitle: "Validate and assess submitted evidence",
      pending: "Pending",
      reviewed: "Reviewed",
      guidelines: "Guidelines",
      search: "Search evidence...",
      upload: "Upload Evidence",
      source: "Source",
      status: "Status",
      verified: "Verified",
      needsAttention: "Needs Additional Verification",
      submit: "Submit",
    },
  };

  const t = content[language];

  const pendingItems = [
    {
      id: "EV-2025-001",
      title_bn: "সেতু প্রকল্পে অতিরিক্ত মূল্য",
      title_en: "Overpricing in bridge project",
      source: "Prothom Alo",
      status: "pending",
      date: "2025-01-20",
    },
    {
      id: "EV-2025-002",
      title_bn: "জেলা হাসপাতালে ওষুধ সংকট",
      title_en: "Medicine shortage at district hospital",
      source: "The Daily Star",
      status: "pending",
      date: "2025-01-18",
    },
  ];

  const reviewedItems = [
    {
      id: "EV-2025-010",
      title_bn: "ভূমি অফিসে ঘুষের অভিযোগ",
      title_en: "Bribery allegation in land office",
      source: "TIB Report",
      status: "verified",
      date: "2025-01-12",
    },
    {
      id: "EV-2025-011",
      title_bn: "ভোট কেন্দ্র পরিবর্তনের গুজব",
      title_en: "Rumor of polling center change",
      source: "Rumor Scanner",
      status: "needs_attention",
      date: "2025-01-11",
    },
  ];

  const filteredPending = pendingItems.filter(
    (i) =>
      query === "" ||
      i.id.toLowerCase().includes(query.toLowerCase()) ||
      (language === "bn" ? i.title_bn : i.title_en).toLowerCase().includes(query.toLowerCase()),
  );
  const filteredReviewed = reviewedItems.filter(
    (i) =>
      query === "" ||
      i.id.toLowerCase().includes(query.toLowerCase()) ||
      (language === "bn" ? i.title_bn : i.title_en).toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h1 className="text-4xl font-bold">{t.title}</h1>
            <p className="text-muted-foreground">{t.subtitle}</p>
          </div>

          <div className="flex gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder={t.search} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-10" />
            </div>
            <Button className="gap-2">
              <Upload className="h-4 w-4" />
              {t.upload}
            </Button>
          </div>

          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="pending">{t.pending}</TabsTrigger>
              <TabsTrigger value="reviewed">{t.reviewed}</TabsTrigger>
              <TabsTrigger value="guidelines">{t.guidelines}</TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              {filteredPending.map((item) => (
                <Card key={item.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge variant="outline" className="font-mono text-xs">{item.id}</Badge>
                        <CardTitle className="text-xl">{language === "bn" ? item.title_bn : item.title_en}</CardTitle>
                        <CardDescription>
                          {t.source}: {item.source} • {item.date}
                        </CardDescription>
                      </div>
                      <Badge className="bg-warning text-black">
                        <Clock className="w-3 h-3 mr-1" />
                        {t.pending}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea placeholder={language === "bn" ? "নোট যুক্ত করুন" : "Add notes"} />
                    <div className="flex gap-2">
                      <Button variant="secondary" className="gap-2">
                        <Shield className="h-4 w-4" />
                        {language === "bn" ? "প্রাথমিক যাচাই" : "Pre-verify"}
                      </Button>
                      <Button className="gap-2">
                        <CheckCircle2 className="h-4 w-4" />
                        {language === "bn" ? "যাচাইকৃত হিসেবে মার্ক করুন" : "Mark as Verified"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="reviewed" className="space-y-4">
              {filteredReviewed.map((item) => (
                <Card key={item.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge variant="outline" className="font-mono text-xs">{item.id}</Badge>
                        <CardTitle className="text-xl">{language === "bn" ? item.title_bn : item.title_en}</CardTitle>
                        <CardDescription>
                          {t.source}: {item.source} • {item.date}
                        </CardDescription>
                      </div>
                      {item.status === "verified" ? (
                        <Badge className="bg-success text-white">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          {t.verified}
                        </Badge>
                      ) : (
                        <Badge className="bg-alert text-white">
                          <AlertTriangle className="w-3 h-3 mr-1" />
                          {t.needsAttention}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea placeholder={language === "bn" ? "রিভিউ মন্তব্য" : "Review comments"} />
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="guidelines">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>{language === "bn" ? "প্রমাণ যাচাই নির্দেশিকা" : "Evidence Verification Guidelines"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-muted-foreground">
                  <p>{language === "bn" ? "সরকারি নথি, গেজেট, এবং জাতীয় পত্রিকার প্রতিবেদনের সাথে মিলিয়ে দেখুন।" : "Cross-check with official documents, gazettes, and national newspapers."}</p>
                  <p>{language === "bn" ? "মাঠ পর্যায়ের সাক্ষাৎকার ও ছবি/ভিডিও প্রমাণ যুক্ত করুন।" : "Add field interviews and photo/video evidence."}</p>
                  <p>{language === "bn" ? "Rumor Scanner এবং TIB রিপোর্টকে রেফারেন্স হিসেবে ব্যবহার করুন।" : "Use Rumor Scanner and TIB reports as references."}</p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default EvidenceReviewer;

