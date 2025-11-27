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
import { Languages, Upload, CheckCircle2, Clock, BookOpen } from "lucide-react";

const Translator = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [text, setText] = useState("");
  const [translated, setTranslated] = useState<string | null>(null);

  const content = {
    bn: {
      title: "অনুবাদক কেন্দ্র",
      subtitle: "স্থানীয় ভাষায় তথ্য পৌঁছে দিন",
      tasks: "অপেক্ষমাণ কাজ",
      mySubmissions: "আমার জমা",
      tools: "টুলস",
      translate: "অনুবাদ করুন",
      submit: "জমা দিন",
      sampleText: "সরকারি গেজেটের তথ্য জনগণের জন্য উন্মুক্ত",
      notes: "অনুবাদ নোট",
    },
    en: {
      title: "Translator Center",
      subtitle: "Bring information to local languages",
      tasks: "Pending Tasks",
      mySubmissions: "My Submissions",
      tools: "Tools",
      translate: "Translate",
      submit: "Submit",
      sampleText: "Information in official gazettes is public",
      notes: "Translation Notes",
    },
  };

  const t = content[language];

  const pendingTasks = [
    { id: "TR-1001", title: "EC Notice", language: "bn→en", deadline: "2025-01-25" },
    { id: "TR-1002", title: "TIB Summary", language: "bn→en", deadline: "2025-01-24" },
    { id: "TR-1003", title: "Rumor Scanner Brief", language: "en→bn", deadline: "2025-01-23" },
  ];

  const submissions = [
    { id: "TR-0901", title: "Health Dept Circular", status: "review", date: "2025-01-18" },
    { id: "TR-0902", title: "Daily Star Article", status: "approved", date: "2025-01-16" },
  ];

  const runTranslate = () => {
    if (!text) return;
    if (language === "bn") setTranslated("তথ্য সরকারি গেজেটে জনসাধারণের জন্য উন্মুক্ত");
    else setTranslated("Official gazette information is open to the public");
  };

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

          <Tabs defaultValue="tasks" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="tasks">{t.tasks}</TabsTrigger>
              <TabsTrigger value="submissions">{t.mySubmissions}</TabsTrigger>
              <TabsTrigger value="tools">{t.tools}</TabsTrigger>
            </TabsList>

            <TabsContent value="tasks" className="space-y-4">
              {pendingTasks.map((task) => (
                <Card key={task.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge variant="outline" className="font-mono text-xs">{task.id}</Badge>
                        <CardTitle className="text-xl">{task.title}</CardTitle>
                        <CardDescription>
                          {task.language} • {task.deadline}
                        </CardDescription>
                      </div>
                      <Badge className="bg-warning text-black">
                        <Clock className="w-3 h-3 mr-1" />
                        {language === "bn" ? "ডেডলাইন" : "Deadline"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea placeholder={t.notes} />
                    <div className="flex gap-2">
                      <Button variant="secondary" className="gap-2">
                        <Upload className="h-4 w-4" />
                        {language === "bn" ? "ফাইল আপলোড" : "Upload file"}
                      </Button>
                      <Button className="gap-2">
                        <Languages className="h-4 w-4" />
                        {language === "bn" ? "কাজ শুরু করুন" : "Start task"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="submissions" className="space-y-4">
              {submissions.map((sub) => (
                <Card key={sub.id} className="border-2">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge variant="outline" className="font-mono text-xs">{sub.id}</Badge>
                        <CardTitle className="text-xl">{sub.title}</CardTitle>
                        <CardDescription>{sub.date}</CardDescription>
                      </div>
                      <Badge className={sub.status === "approved" ? "bg-success text-white" : "bg-warning text-black"}>
                        {sub.status === "approved" ? (
                          <>
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            {language === "bn" ? "অনুমোদিত" : "Approved"}
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3 mr-1" />
                            {language === "bn" ? "পর্যালোচনাধীন" : "Under Review"}
                          </>
                        )}
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="tools">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    {language === "bn" ? "দ্রুত অনুবাদ" : "Quick Translate"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Input value={text} onChange={(e) => setText(e.target.value)} placeholder={t.sampleText} />
                  <div className="flex gap-2">
                    <Button className="gap-2" onClick={runTranslate}>
                      <Languages className="h-4 w-4" />
                      {t.translate}
                    </Button>
                    {translated && (
                      <Badge className="bg-success text-white">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        {language === "bn" ? "অনুবাদ সম্পন্ন" : "Translated"}
                      </Badge>
                    )}
                  </div>
                  {translated && <div className="p-3 rounded-lg bg-muted/50 text-sm">{translated}</div>}
                  <Button variant="secondary" className="gap-2">
                    <Upload className="h-4 w-4" />
                    {t.submit}
                  </Button>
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

export default Translator;

