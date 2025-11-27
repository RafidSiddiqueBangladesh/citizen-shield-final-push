import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, AlertTriangle, TrendingUp, Download } from "lucide-react";

const Tenders = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");

  const content = {
    bn: {
      title: "টেন্ডার স্বচ্ছতা পোর্টাল",
      subtitle: "সকল সরকারি দরপত্র এবং চুক্তি",
      download: "ডাউনলোড",
      bidders: "দরপত্রদাতা",
      winner: "বিজয়ী",
      amount: "পরিমাণ",
      status: "অবস্থা",
      aiAlert: "AI সতর্কতা",
      tenders: [
        {
          id: "TNR-2025-0142",
          title: "রাজশাহী-দিনাজপুর মহাসড়ক সংস্কার প্রকল্প",
          department: "সড়ক ও জনপথ বিভাগ",
          amount: "৩৫০ কোটি টাকা",
          bidders: 8,
          winner: "ABC Construction Ltd.",
          status: "চলমান",
          aiAlert: "মূল্য মিরর সনাক্ত - ৩টি বিড অস্বাভাবিকভাবে কাছাকাছি",
          riskLevel: "high",
        },
        {
          id: "TNR-2025-0138",
          title: "সিলেট মেডিকেল কলেজ সরঞ্জাম ক্রয়",
          department: "স্বাস্থ্য মন্ত্রণালয়",
          amount: "১২০ কোটি টাকা",
          bidders: 12,
          winner: "MediCorp Bangladesh",
          status: "সম্পন্ন",
          aiAlert: null,
          riskLevel: "low",
        },
        {
          id: "TNR-2025-0135",
          title: "কুড়িগ্রাম কমিউনিটি সেন্টার নির্মাণ",
          department: "স্থানীয় সরকার বিভাগ",
          amount: "৪৫ কোটি টাকা",
          bidders: 5,
          winner: "XYZ Builders",
          status: "বিড মূল্যায়ন",
          aiAlert: "বিজয়ী ঘূর্ণন প্যাটার্ন - এই ঠিকাদার গত ৩টি অনুরূপ প্রকল্প জিতেছে",
          riskLevel: "medium",
        },
      ],
    },
    en: {
      title: "Tender Transparency Portal",
      subtitle: "All government tenders and contracts",
      download: "Download",
      bidders: "Bidders",
      winner: "Winner",
      amount: "Amount",
      status: "Status",
      aiAlert: "AI Alert",
      tenders: [
        {
          id: "TNR-2025-0142",
          title: "Rajshahi-Dinajpur Highway Renovation Project",
          department: "Roads & Highways Department",
          amount: "350 Crore Taka",
          bidders: 8,
          winner: "ABC Construction Ltd.",
          status: "Ongoing",
          aiAlert: "Price mirroring detected - 3 bids unusually close",
          riskLevel: "high",
        },
        {
          id: "TNR-2025-0138",
          title: "Sylhet Medical College Equipment Purchase",
          department: "Ministry of Health",
          amount: "120 Crore Taka",
          bidders: 12,
          winner: "MediCorp Bangladesh",
          status: "Completed",
          aiAlert: null,
          riskLevel: "low",
        },
        {
          id: "TNR-2025-0135",
          title: "Kurigram Community Center Construction",
          department: "Local Government Division",
          amount: "45 Crore Taka",
          bidders: 5,
          winner: "XYZ Builders",
          status: "Bid Evaluation",
          aiAlert: "Winner rotation pattern - this contractor won last 3 similar projects",
          riskLevel: "medium",
        },
      ],
    },
  };

  const t = content[language];

  const riskColors = {
    low: "bg-success/10 text-success border-success/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    high: "bg-alert/10 text-alert border-alert/20",
  };

  const statusColors = {
    চলমান: "bg-info/10 text-info border-info/20",
    সম্পন্ন: "bg-success/10 text-success border-success/20",
    "বিড মূল্যায়ন": "bg-warning/10 text-warning border-warning/20",
    Ongoing: "bg-info/10 text-info border-info/20",
    Completed: "bg-success/10 text-success border-success/20",
    "Bid Evaluation": "bg-warning/10 text-warning border-warning/20",
  };

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />
      
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold text-foreground">{t.title}</h1>
            <p className="text-lg text-muted-foreground">{t.subtitle}</p>
          </div>

          {/* Tenders List */}
          <div className="space-y-6">
            {t.tenders.map((tender) => (
              <Card key={tender.id} className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                    <Badge variant="outline" className="font-mono text-xs">
                      {tender.id}
                    </Badge>
                    <Badge className={statusColors[tender.status as keyof typeof statusColors]}>
                      {tender.status}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl">{tender.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{tender.department}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* AI Alert */}
                  {tender.aiAlert && (
                    <div className={`flex items-start gap-3 p-4 rounded-lg border ${riskColors[tender.riskLevel as keyof typeof riskColors]}`}>
                      <AlertTriangle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold mb-1">{t.aiAlert}</div>
                        <div className="text-sm">{tender.aiAlert}</div>
                      </div>
                    </div>
                  )}

                  {/* Tender Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">{t.amount}</div>
                      <div className="font-bold text-lg">{tender.amount}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">{t.bidders}</div>
                      <div className="font-bold text-lg flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        {tender.bidders}
                      </div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-xs text-muted-foreground mb-1">{t.winner}</div>
                      <div className="font-semibold">{tender.winner}</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <FileText className="h-4 w-4" />
                      {language === "bn" ? "বিস্তারিত দেখুন" : "View Details"}
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2">
                      <Download className="h-4 w-4" />
                      {t.download}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default Tenders;
