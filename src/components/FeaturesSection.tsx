import { Shield, CheckCircle, GraduationCap, Phone, BarChart3, FileCheck } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface FeaturesSectionProps {
  language: "bn" | "en";
}

const FeaturesSection = ({ language }: FeaturesSectionProps) => {
  const content = {
    bn: {
      title: "আমাদের সেবাসমূহ",
      subtitle: "স্বচ্ছতা এবং জবাবদিহিতার জন্য সমন্বিত সমাধান",
      features: [
        {
          icon: Shield,
          title: "নিরাপদ ডিজিটাল স্পেস",
          description: "সাংবাদিক, হুইসেলব্লোয়ার এবং নাগরিকদের জন্য সুরক্ষিত রিপোর্টিং এবং যোগাযোগ",
          color: "primary",
        },
        {
          icon: CheckCircle,
          title: "সত্য যাচাই ইঞ্জিন",
          description: "AI-চালিত এবং মানব-যাচাইকৃত ফ্যাক্ট-চেকিং দুর্নীতি এবং নির্বাচনী দাবির জন্য",
          color: "info",
        },
        {
          icon: GraduationCap,
          title: "ডিজিটাল সাক্ষরতা",
          description: "ভোটার শিক্ষা, অধিকার সচেতনতা এবং মিথ্যা তথ্য শনাক্তকরণ প্রশিক্ষণ",
          color: "warning",
        },
        {
          icon: Phone,
          title: "সর্বজনীন হেল্পলাইন ১৬৯৯৯",
          description: "বাটন ফোনের জন্য টোল-ফ্রি IVR সিস্টেম - কোন ইন্টারনেট প্রয়োজন নেই",
          color: "success",
        },
        {
          icon: BarChart3,
          title: "জেলা র‍্যাঙ্কিং সিস্টেম",
          description: "৬৪টি জেলার মাসিক সততা স্কোর - স্বচ্ছতার মাধ্যমে জবাবদিহিতা",
          color: "secondary",
        },
        {
          icon: FileCheck,
          title: "টেন্ডার স্বচ্ছতা",
          description: "সম্পূর্ণ দরপত্র নথি, AI সিন্ডিকেট সনাক্তকরণ এবং দুর্নীতি সতর্কতা",
          color: "alert",
        },
      ],
    },
    en: {
      title: "Our Services",
      subtitle: "Integrated solutions for transparency and accountability",
      features: [
        {
          icon: Shield,
          title: "Safe Digital Spaces",
          description: "Secure reporting and communication for journalists, whistleblowers, and citizens",
          color: "primary",
        },
        {
          icon: CheckCircle,
          title: "Fact-Checking Engine",
          description: "AI-powered and human-verified fact-checking for corruption and election claims",
          color: "info",
        },
        {
          icon: GraduationCap,
          title: "Digital Literacy",
          description: "Voter education, rights awareness, and misinformation identification training",
          color: "warning",
        },
        {
          icon: Phone,
          title: "Universal Helpline 16999",
          description: "Toll-free IVR system for button phones - no internet required",
          color: "success",
        },
        {
          icon: BarChart3,
          title: "District Ranking System",
          description: "Monthly integrity scores for all 64 districts - accountability through transparency",
          color: "secondary",
        },
        {
          icon: FileCheck,
          title: "Tender Transparency",
          description: "Complete tender documents, AI syndicate detection, and corruption alerts",
          color: "alert",
        },
      ],
    },
  };

  const t = content[language];

  const colorClasses = {
    primary: "text-primary bg-primary/10",
    info: "text-info bg-info/10",
    warning: "text-warning bg-warning/10",
    success: "text-success bg-success/10",
    secondary: "text-secondary bg-secondary/10",
    alert: "text-alert bg-alert/10",
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            {t.title}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg ${colorClasses[feature.color as keyof typeof colorClasses]} flex items-center justify-center mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
