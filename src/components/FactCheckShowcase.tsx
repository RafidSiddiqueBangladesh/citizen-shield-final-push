import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface FactCheckShowcaseProps {
  language: "bn" | "en";
}

const FactCheckShowcase = ({ language }: FactCheckShowcaseProps) => {
  const navigate = useNavigate();
  const content = {
    bn: {
      title: "সাম্প্রতিক সত্য যাচাই",
      subtitle: "AI এবং মানব বিশেষজ্ঞদের দ্বারা যাচাইকৃত দাবি",
      claims: [
        {
          id: "BD-EL-1021",
          text: "ভোটের দিন ইভিএম কাজ করবে না",
          status: "false",
          method: "নির্বাচন কমিশনের অফিসিয়াল নোটিস + ফিল্ড রিপোর্ট",
          district: "কুড়িগ্রাম",
          risk: "উচ্চ",
        },
        {
          id: "BD-CR-2043",
          text: "এক্স সেতু প্রকল্পে ৫০০ কোটি টাকা জালিয়াতি",
          status: "true",
          method: "টেন্ডার নথি বিশ্লেষণ + IMED রিপোর্ট",
          district: "ঢাকা",
          risk: "সর্বোচ্চ",
        },
        {
          id: "BD-PO-3012",
          text: "সরকারি খাদ্য সহায়তা প্রতিটি পরিবারে পৌঁছেছে",
          status: "misleading",
          method: "ফিল্ড সমীক্ষা + উপকারভোগী ডাটা",
          district: "সিলেট",
          risk: "মাঝারি",
        },
      ],
    },
    en: {
      title: "Recent Fact Checks",
      subtitle: "Claims verified by AI and human experts",
      claims: [
        {
          id: "BD-EL-1021",
          text: "EVMs will not work on election day",
          status: "false",
          method: "Official EC notice + field reports",
          district: "Kurigram",
          risk: "High",
        },
        {
          id: "BD-CR-2043",
          text: "500 crore taka fraud in X bridge project",
          status: "true",
          method: "Tender document analysis + IMED report",
          district: "Dhaka",
          risk: "Critical",
        },
        {
          id: "BD-PO-3012",
          text: "Government food aid reached every family",
          status: "misleading",
          method: "Field survey + beneficiary data",
          district: "Sylhet",
          risk: "Medium",
        },
      ],
    },
  };

  const t = content[language];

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

  const riskColors = {
    উচ্চ: "bg-alert text-alert-foreground",
    মাঝারি: "bg-warning text-foreground",
    সর্বোচ্চ: "bg-destructive text-destructive-foreground",
    High: "bg-alert text-alert-foreground",
    Medium: "bg-warning text-foreground",
    Critical: "bg-destructive text-destructive-foreground",
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            {t.title}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.claims.map((claim) => {
            const status = statusConfig[claim.status as keyof typeof statusConfig];
            const Icon = status.icon;

            return (
              <Card key={claim.id} className="border-2 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate("/fact-check")}> 
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <Badge variant="outline" className="font-mono text-xs">
                      {claim.id}
                    </Badge>
                    <Badge className={riskColors[claim.risk as keyof typeof riskColors]}>
                      {claim.risk}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">
                    {claim.text}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${status.color}`}>
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-semibold">{status.label}</span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div>
                      <span className="font-semibold">{language === "bn" ? "পদ্ধতি:" : "Method:"}</span>
                      <p className="mt-1">{claim.method}</p>
                    </div>
                    <div>
                      <span className="font-semibold">{language === "bn" ? "জেলা:" : "District:"}</span> {claim.district}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FactCheckShowcase;
