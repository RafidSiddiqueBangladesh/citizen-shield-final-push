import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mic, MessageSquare, Clock } from "lucide-react";

interface HelplineSectionProps {
  language: "bn" | "en";
}

const HelplineSection = ({ language }: HelplineSectionProps) => {
  const content = {
    bn: {
      title: "সর্বজনীন হেল্পলাইন",
      number: "১৬৯৯৯",
      subtitle: "টোল-ফ্রি • বাটন ফোন সামঞ্জস্যপূর্ণ • ২৪/৭ উপলব্ধ",
      callNow: "এখনই কল করুন",
      features: [
        {
          icon: Phone,
          title: "কোন ইন্টারনেট প্রয়োজন নেই",
          description: "সকল মোবাইল অপারেটর থেকে কাজ করে",
        },
        {
          icon: Mic,
          title: "বাংলা ভয়েস মেনু",
          description: "সিলেটি, চাটগাঁইয়া, রোহিঙ্গা",
        },
        {
          icon: MessageSquare,
          title: "গোপনীয় রিপোর্টিং",
          description: "আপনার পরিচয় সুরক্ষিত থাকবে",
        },
        {
          icon: Clock,
          title: "তাৎক্ষণিক সাড়া",
          description: "জরুরি ক্ষেত্রে দ্রুত কর্মব্যবস্থা",
        },
      ],
      menu: [
        "১ চাপুন: স্থানীয় প্রকল্প তথ্য",
        "২ চাপুন: দুর্নীতি রিপোর্ট",
        "৩ চাপুন: অভিযোগের স্থিতি",
        "৪ চাপুন: আপনার অধিকার জানুন",
        "৫ চাপুন: স্বেচ্ছাসেবকের সাথে কথা বলুন",
        "৬ চাপুন: আইনি সহায়তা",
      ],
    },
    en: {
      title: "Universal Helpline",
      number: "16999",
      subtitle: "Toll-Free • Button Phone Compatible • 24/7 Available",
      callNow: "Call Now",
      features: [
        {
          icon: Phone,
          title: "No Internet Required",
          description: "Works from all mobile operators",
        },
        {
          icon: Mic,
          title: "Bangla Voice Menu",
          description: "Sylheti, Chittagonian, Rohingya",
        },
        {
          icon: MessageSquare,
          title: "Confidential Reporting",
          description: "Your identity stays protected",
        },
        {
          icon: Clock,
          title: "Instant Response",
          description: "Fast action on urgent cases",
        },
      ],
      menu: [
        "Press 1: Local project info",
        "Press 2: Report corruption",
        "Press 3: Complaint status",
        "Press 4: Know your rights",
        "Press 5: Talk to volunteer",
        "Press 6: Legal help",
      ],
    },
  };

  const t = content[language];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-secondary to-info">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-secondary-foreground">
            {t.title}
          </h2>
          <div className="space-y-2">
            <div className="text-6xl sm:text-7xl md:text-8xl font-bold text-secondary-foreground tracking-tight">
              {t.number}
            </div>
            <p className="text-lg sm:text-xl text-secondary-foreground/80">
              {t.subtitle}
            </p>
          </div>
          <Button size="lg" className="bg-alert hover:bg-alert/90 text-alert-foreground font-semibold shadow-xl text-lg px-8">
            <Phone className="mr-2 h-5 w-5" />
            {t.callNow}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {t.features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex items-start gap-4 bg-secondary-foreground/10 backdrop-blur-sm p-6 rounded-lg border border-secondary-foreground/20">
                <div className="w-12 h-12 rounded-lg bg-secondary-foreground/20 text-secondary-foreground flex items-center justify-center flex-shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-secondary-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-secondary-foreground/70">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <Card className="border-2 border-secondary-foreground/20 bg-secondary-foreground/10 backdrop-blur-sm">
          <CardContent className="p-8">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              {language === "bn" ? "IVR মেনু" : "IVR Menu"}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {t.menu.map((item, index) => (
                <div key={index} className="flex items-center gap-3 text-foreground">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-sm sm:text-base">{item}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HelplineSection;
