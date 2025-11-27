import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, XCircle, AlertTriangle, Search } from "lucide-react";

const FactCheck = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  const content = {
    bn: {
      title: "সত্য যাচাই ডাটাবেস",
      subtitle: "সকল যাচাইকৃত দাবি এবং তথ্য",
      search: "অনুসন্ধান করুন...",
      filterAll: "সব",
      filterTrue: "সত্য",
      filterFalse: "মিথ্যা",
      filterMisleading: "বিভ্রান্তিকর",
      method: "পদ্ধতি:",
      district: "জেলা:",
      date: "তারিখ:",
    },
    en: {
      title: "Fact Check Database",
      subtitle: "All verified claims and information",
      search: "Search...",
      filterAll: "All",
      filterTrue: "True",
      filterFalse: "False",
      filterMisleading: "Misleading",
      method: "Method:",
      district: "District:",
      date: "Date:",
    },
  };

  const t = content[language];

  const allClaims = [
    {
      id: "BD-EL-1021",
      text_bn: "ভোটের দিন ইভিএম কাজ করবে না",
      text_en: "EVMs will not work on election day",
      status: "false",
      method_bn: "নির্বাচন কমিশনের অফিসিয়াল নোটিস + ফিল্ড রিপোর্ট",
      method_en: "Official EC notice + field reports",
      source: "Bangladesh Election Commission",
      district: language === "bn" ? "কুড়িগ্রাম" : "Kurigram",
      risk_bn: "উচ্চ",
      risk_en: "High",
      date: "2025-01-15",
    },
    {
      id: "BD-CR-2043",
      text_bn: "এক্স সেতু প্রকল্পে ৫০০ কোটি টাকা জালিয়াতি",
      text_en: "500 crore taka fraud in X bridge project",
      status: "true",
      method_bn: "টেন্ডার নথি বিশ্লেষণ + IMED রিপোর্ট",
      method_en: "Tender document analysis + IMED report",
      source: "IMED + Prothom Alo",
      district: language === "bn" ? "ঢাকা" : "Dhaka",
      risk_bn: "সর্বোচ্চ",
      risk_en: "Critical",
      date: "2025-01-10",
    },
    {
      id: "BD-PO-3012",
      text_bn: "সরকারি খাদ্য সহায়তা প্রতিটি পরিবারে পৌঁছেছে",
      text_en: "Government food aid reached every family",
      status: "misleading",
      method_bn: "ফিল্ড সমীক্ষা + উপকারভোগী ডাটা",
      method_en: "Field survey + beneficiary data",
      source: "Field Survey + Local Govt",
      district: language === "bn" ? "সিলেট" : "Sylhet",
      risk_bn: "মাঝারি",
      risk_en: "Medium",
      date: "2025-01-08",
    },
    {
      id: "BD-EL-1045",
      text_bn: "বিদেশী নাগরিকদের ভোটার তালিকায় যুক্ত করা হয়েছে",
      text_en: "Foreign nationals added to voter list",
      status: "false",
      method_bn: "জাতীয় পরিচয়পত্র কর্তৃপক্ষ যাচাই + তালিকা বিশ্লেষণ",
      method_en: "National ID Authority verification + list analysis",
      source: "NID Authority",
      district: language === "bn" ? "চট্টগ্রাম" : "Chattogram",
      risk_bn: "উচ্চ",
      risk_en: "High",
      date: "2025-01-12",
    },
    {
      id: "BD-CR-2055",
      text_bn: "স্থানীয় হাসপাতালে চিকিৎসা সরঞ্জাম ক্রয়ে অতিরিক্ত মূল্য",
      text_en: "Overpricing in medical equipment purchase at local hospital",
      status: "true",
      method_bn: "ক্রয় আদেশ পর্যালোচনা + বাজার মূল্য তুলনা",
      method_en: "Purchase order review + market price comparison",
      source: "Health Dept Circular + The Daily Star",
      district: language === "bn" ? "রাজশাহী" : "Rajshahi",
      risk_bn: "মাঝারি",
      risk_en: "Medium",
      date: "2025-01-05",
    },
    {
      id: "BD-RS-4001",
      text_bn: "ভোট কেন্দ্র পরিবর্তনের গুজব ছড়ানো হচ্ছে",
      text_en: "Rumor spreading about polling center changes",
      status: "false",
      method_bn: "Rumor Scanner রিপোর্ট + স্থানীয় প্রশাসন",
      method_en: "Rumor Scanner report + local administration",
      source: "Rumor Scanner",
      district: language === "bn" ? "ময়মনসিংহ" : "Mymensingh",
      risk_bn: "মাঝারি",
      risk_en: "Medium",
      date: "2025-01-09",
    },
    {
      id: "BD-GZ-5002",
      text_bn: "সরকারি গেজেটে নতুন নীতিমালা প্রকাশ",
      text_en: "New policy published in official gazette",
      status: "true",
      method_bn: "সরকারি গেজেট + মন্ত্রণালয় নোটিস",
      method_en: "Official gazette + ministry notice",
      source: "Bangladesh Govt Gazette",
      district: language === "bn" ? "জাতীয়" : "National",
      risk_bn: "নিম্ন",
      risk_en: "Low",
      date: "2025-01-07",
    },
  ];

  const statusConfig = {
    true: {
      icon: CheckCircle,
      label: language === "bn" ? "সত্য" : "True",
      color: "bg-success/10 text-success border-success/20",
    },
    false: {
      icon: XCircle,
      label: language === "bn" ? "মিথ্যা" : "False",
      color: "bg-alert/10 text-alert border-alert/20",
    },
    misleading: {
      icon: AlertTriangle,
      label: language === "bn" ? "বিভ্রান্তিকর" : "Misleading",
      color: "bg-warning/10 text-warning border-warning/20",
    },
  };

  const filteredClaims = allClaims.filter(claim => {
    const matchesSearch = searchQuery === "" ||
      claim[`text_${language}` as keyof typeof claim].toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || claim.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  // Rumor scanner / media flags (TV channels or outlets with flagged false reports)
  const rumorAlerts = [
    {
      id: "RUM-TV-01",
      outlet: "Jamuna TV",
      claim_en: "Breaking: Rigging reported at multiple Dhaka polling centers",
      claim_bn: "ব্রেকিং: ঢাকা-র বিভিন্ন ভোটকেন্দ্রে জালিয়াতির রিপোর্ট",
      status: "false",
      note_en: "Checked against EC statements — claim unfounded.",
      note_bn: "নির্বাচন কমিশনের বিবৃতির সঙ্গে যাচাই করা হয়েছে — ভিত্তিহীন।",
      date: "2025-01-11",
    },
    {
      id: "RUM-ONLINE-02",
      outlet: "SomeTV",
      claim_en: "Vaccine distribution halted in several districts",
      claim_bn: "কয়েকটি জেলায় টিকা বিতরণ বন্ধ হয়েছে",
      status: "false",
      note_en: "Local health offices reported normal operations.",
      note_bn: "স্থানীয় স্বাস্থ্য অফিসগুলির রিপোর্ট অনুযায়ী কার্যক্রম স্বাভাবিক।",
      date: "2025-01-10",
    },
  ];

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

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t.search}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.filterAll}</SelectItem>
                <SelectItem value="true">{t.filterTrue}</SelectItem>
                <SelectItem value="false">{t.filterFalse}</SelectItem>
                <SelectItem value="misleading">{t.filterMisleading}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Claims List */}
          {/* Rumor Scanner / Media Flags */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">{language === "bn" ? "রুমর স্ক্যানার — মিডিয়া ফ্ল্যাগ" : "Rumor Scanner — Media Flags"}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rumorAlerts.map((r) => (
                <Card key={r.id} className="border-2 hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{r.outlet}</div>
                        <div className="text-sm text-muted-foreground">{r.date}</div>
                      </div>
                      <Badge variant="outline" className="font-mono text-xs">{r.id}</Badge>
                    </div>
                    <CardTitle className="text-lg mt-2">
                      {language === "bn" ? r.claim_bn : r.claim_en}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">{language === "bn" ? r.note_bn : r.note_en}</div>
                    <div className="mt-3">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-alert/10 text-alert">
                        <XCircle className="h-4 w-4" /> {language === "bn" ? "ফ্ল্যাগ: মিথ্যা" : "Flagged: False"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            {filteredClaims.map((claim) => {
              const status = statusConfig[claim.status as keyof typeof statusConfig];
              const Icon = status.icon;

              return (
                <Card key={claim.id} className="border-2 hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                      <Badge variant="outline" className="font-mono text-xs">
                        {claim.id}
                      </Badge>
                      <div className="flex items-center gap-2">
                        <Badge className={claim[`risk_${language}` as keyof typeof claim] === (language === "bn" ? "সর্বোচ্চ" : "Critical") ? "bg-destructive text-destructive-foreground" : "bg-alert text-alert-foreground"}>
                          {claim[`risk_${language}` as keyof typeof claim]}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{claim.date}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl leading-tight">
                      {claim[`text_${language}` as keyof typeof claim]}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${status.color}`}>
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-semibold">{status.label}</span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div>
                        <span className="font-semibold">{t.method}</span>
                        <p className="mt-1">{claim[`method_${language}` as keyof typeof claim]}</p>
                      </div>
                      {"source" in claim && (
                        <div>
                          <span className="font-semibold">{language === "bn" ? "সূত্র:" : "Source:"}</span> {claim.source as string}
                        </div>
                      )}
                      <div className="flex gap-4">
                        <div>
                          <span className="font-semibold">{t.district}</span> {claim.district}
                        </div>
                        <div>
                          <span className="font-semibold">{t.date}</span> {claim.date}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default FactCheck;
