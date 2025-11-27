import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, AlertTriangle, Upload } from "lucide-react";

const CyberCrime = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const content = {
    bn: {
      title: "সাইবার অপরাধ রিপোর্টিং",
      category: "বিভাগ",
      categories: ["ফেসবুক স্ক্যাম", "টুইটার ভুয়া তথ্য", "মোবাইল ফ্রড", "ফিশিং"],
      name: "নাম",
      phone: "ফোন",
      description: "বিবরণ",
      evidence: "প্রমাণ",
      submit: "জমা দিন",
    },
    en: {
      title: "Cyber Crime Reporting",
      category: "Category",
      categories: ["Facebook Scam", "Twitter Misinformation", "Mobile Fraud", "Phishing"],
      name: "Name",
      phone: "Phone",
      description: "Description",
      evidence: "Evidence",
      submit: "Submit",
    },
  };
  const t = content[language];

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center space-y-3 mb-10">
            <h1 className="text-4xl font-bold">{t.title}</h1>
          </div>
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                {t.title}
              </CardTitle>
              <CardDescription className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                {language === "bn" ? "জরুরি ক্ষেত্রে ১৬৯৯৯ নম্বরে কল করুন" : "For emergencies call 16999"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder={t.category} />
                </SelectTrigger>
                <SelectContent>
                  {t.categories.map((c, i) => (
                    <SelectItem key={i} value={String(i)}>{c}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input placeholder={t.name} />
              <Input placeholder={t.phone} />
              <Textarea placeholder={t.description} />
              <Button variant="secondary" className="gap-2">
                <Upload className="h-4 w-4" />
                {t.evidence}
              </Button>
              <Button>{t.submit}</Button>
            </CardContent>
          </Card>
        </div>
      </section>
      <Footer language={language} />
    </div>
  );
};

export default CyberCrime;

