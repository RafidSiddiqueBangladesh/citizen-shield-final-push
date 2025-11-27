import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Learning = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const location = useLocation();
  const navigate = useNavigate();

  // Controlled tab value to open specific tabs from links
  const [tab, setTab] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("tab") || "videos";
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const t = params.get("tab");
    if (t && t !== tab) setTab(t);
  }, [location.search, tab]);

  const content = {
    bn: {
      title: "শিক্ষা কেন্দ্র",
      videos: "ভিডিও",
      guides: "গাইড",
      quiz: "কুইজ",
      certificate: "শংসাপত্র",
      startQuiz: "কুইজ শুরু করুন",
      submitQuiz: "জমা দিন",
      download: "ডাউনলোড",
    },
    en: {
      title: "Learning Center",
      videos: "Videos",
      guides: "Guides",
      quiz: "Quiz",
      certificate: "Certificate",
      startQuiz: "Start Quiz",
      submitQuiz: "Submit",
      download: "Download",
    },
  };

  const t = content[language];

  // Curated, election & civic literacy videos (UPDATED WITH VERIFIED WORKING IDs)
  const videos = [
    { title_bn: "বাংলাদেশে কিভাবে ভোট দেবেন - স্টেপ বাই স্টেপ", title_en: "How to Vote in Bangladesh - Step by Step", id: "B89NtKHOfe8" },
    { title_bn: "ভোটার রেজিস্ট্রেশন দেখুন", title_en: "Registering to Vote - What to Expect", id: "jTUWx1NXa4s" }, // VERIFIED NEW ID
    { title_bn: "নির্বাচন পর্যবেক্ষণ ও দায়িত্ব", title_en: "Election Observers & Your Rights", id: "5Y83xq7xfps" }, // VERIFIED NEW ID
    { title_bn: "নকল খবর চিনুন - টিপস", title_en: "Identifying Fake News - Simple Tips", id: "bp9uuVznJHU" }, // VERIFIED NEW ID
    { title_bn: "ক্যাম্পেইন কি বলছে - গুরুত্ব ও নাগরিক ভূমিকা", title_en: "Campaign Messaging & Citizen Role", id: "1M2Y94N7-do" }, // VERIFIED NEW ID
  ];

  const guides = [
    { title_bn: "RTI আইন সহজ ভাষায়", title_en: "RTI Act Simplified", desc_bn: "কীভাবে আবেদন করবেন", desc_en: "How to apply" },
    { title_bn: "ভোটের দিন প্রস্তুতি", title_en: "Election Day Prep", desc_bn: "আপনার করণীয়", desc_en: "Your checklist" },
    { title_bn: "ভোটারের অধিকার ও দায়িত্ব", title_en: "Voter Rights & Responsibilities", desc_bn: "আপনার মৌলিক অধিকার", desc_en: "Your basic rights" },
    { title_bn: "নকল খবর চিহ্নিতকরণ গাইড", title_en: "Guide to Spotting Fake News", desc_bn: "সূত্র ও যাচাই কৌশল", desc_en: "Source checking and verification" },
    { title_bn: "কীভাবে অভিযোগ করবেন", title_en: "How to File a Complaint", desc_bn: "সঠিক কর্তৃপক্ষকে জানিয়ে দিন", desc_en: "Report to the right authority" },
  ];

  const questions = [
    { q_bn: "ভোটার তালিকা কে রক্ষণাবেক্ষণ করে?", q_en: "Who maintains the voter list?", a: 0, options_bn: ["EC", "TIB", "Police"], options_en: ["EC", "TIB", "Police"] },
    { q_bn: "RTI আবেদন কত দিনে উত্তর?", q_en: "RTI response time?", a: 1, options_bn: ["৭ দিন", "২০ দিন", "৩০ দিন"], options_en: ["7 days", "20 days", "30 days"] },
    { q_bn: "গেজেট কার দ্বারা প্রকাশিত হয়?", q_en: "Who publishes the gazette?", a: 2, options_bn: ["ইসি", "TIB", "সরকার"], options_en: ["EC", "TIB", "Govt"] },
    { q_bn: "ভোটের দিনে জরুরি নম্বর?", q_en: "Emergency number on election day?", a: 1, options_bn: ["৯৯৯", "১৬৯৯৯", "১২৩৪"], options_en: ["999", "16999", "1234"] },
    { q_bn: "ভুয়া খবর যাচাইয়ের প্রথম ধাপ?", q_en: "First step to verify fake news?", a: 0, options_bn: ["সূত্র যাচাই", "শেয়ার", "কমেন্ট"], options_en: ["Check source", "Share", "Comment"] },
  ];

  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [score, setScore] = useState<number | null>(null);

  const submitQuiz = () => {
    const s = answers.reduce((acc, ans, i) => (ans === questions[i].a ? acc + 1 : acc), 0);
    setScore(s);
  };

  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <div className="flex items-center justify-center gap-4">
              <h1 className="text-4xl font-bold">{t.title}</h1>
              <div className="flex items-center gap-2">
                <Button size="sm" variant={language === "bn" ? "default" : "outline"} onClick={() => setLanguage("bn")}>বাংলা</Button>
                <Button size="sm" variant={language === "en" ? "default" : "outline"} onClick={() => setLanguage("en")}>English</Button>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {videos.length} {language === "bn" ? "ভিডিও" : "videos"} • {guides.length} {language === "bn" ? "গাইড" : "guides"} • {questions.length} {language === "bn" ? "কুইজ" : "quiz items"}
            </div>
          </div>

          <Tabs
            value={tab}
            onValueChange={(v) => {
              setTab(v);
              // keep URL in sync
              const params = new URLSearchParams(location.search);
              params.set("tab", v);
              navigate({ pathname: location.pathname, search: params.toString() }, { replace: true });
            }}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-4 mb-6">
              <TabsTrigger value="videos">{t.videos} ({videos.length})</TabsTrigger>
              <TabsTrigger value="guides">{t.guides} ({guides.length})</TabsTrigger>
              <TabsTrigger value="quiz">{t.quiz} ({questions.length})</TabsTrigger>
              <TabsTrigger value="certificate">{t.certificate}</TabsTrigger>
            </TabsList>

            <TabsContent value="videos">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {videos.map((v, i) => (
                  <Card key={i} className="border-2">
                    <CardHeader>
                      <CardTitle>{language === "bn" ? v.title_bn : v.title_en}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-video rounded-lg overflow-hidden">
                        <iframe
                          src={`https://www.youtube.com/embed/${v.id}`}
                          title="video"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="guides">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {guides.map((g, i) => (
                  <Card key={i} className="border-2">
                    <CardHeader>
                      <CardTitle>{language === "bn" ? g.title_bn : g.title_en}</CardTitle>
                      <CardDescription>{language === "bn" ? g.desc_bn : g.desc_en}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Input placeholder={language === "bn" ? "নোট লিখুন" : "Write notes"} />
                      <Button variant="secondary" className="mt-3">{language === "bn" ? "ডাউনলোড গাইড" : "Download guide"}</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="quiz">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>{language === "bn" ? "ইন্টারেক্টিভ কুইজ" : "Interactive Quiz"}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!started ? (
                    <Button onClick={() => setStarted(true)}>{t.startQuiz}</Button>
                  ) : (
                    <div className="space-y-6">
                      {questions.map((q, i) => (
                        <div key={i} className="space-y-2">
                          <div className="font-medium">{language === "bn" ? q.q_bn : q.q_en}</div>
                          <div className="flex flex-wrap gap-2">
                            {(language === "bn" ? q.options_bn : q.options_en).map((opt, oi) => (
                              <Button
                                key={oi}
                                variant={answers[i] === oi ? "default" : "outline"}
                                onClick={() => setAnswers((prev) => prev.map((v, idx) => (idx === i ? oi : v)))}
                              >
                                {opt}
                              </Button>
                            ))}
                          </div>
                        </div>
                      ))}
                      <Button onClick={submitQuiz}>{t.submitQuiz}</Button>
                      {score !== null && (
                        <div className="flex items-center gap-3">
                          <Badge className="bg-primary text-white">{language === "bn" ? "স্কোর" : "Score"}: {score}/{questions.length}</Badge>
                          <Badge className={score >= questions.length - 1 ? "bg-success text-white" : "bg-warning text-black"}>
                            {score >= questions.length - 1 ? (language === "bn" ? "পাস" : "Pass") : (language === "bn" ? "চেষ্টা করুন" : "Try Again")}
                          </Badge>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="certificate">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle>{language === "bn" ? "শংসাপত্র" : "Certificate"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="p-6 border rounded-lg text-center">
                    <div className="text-2xl font-bold">{language === "bn" ? "অর্জনের শংসাপত্র" : "Certificate of Achievement"}</div>
                    <div className="text-muted-foreground mt-2">{language === "bn" ? "ডিজিটাল সাক্ষরতা মডিউল সম্পন্ন" : "Completed Digital Literacy Module"}</div>
                  </div>
                  <Button className="mt-4" onClick={printCertificate}>{t.download}</Button>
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

export default Learning;