import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/use-toast";
import { Users, Award, Heart, Star } from "lucide-react";

const Volunteer = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const { toast } = useToast();
  const navigate = useNavigate();

  const content = {
    bn: {
      title: "কমিউনিটি গার্ডিয়ান নেটওয়ার্ক",
      subtitle: "গণতান্ত্রিক ভবিষ্যৎ রক্ষায় স্বেচ্ছাসেবক হিসেবে যোগ দিন",
      joinNow: "এখনই যোগ দিন",
      learnMore: "আরও জানুন",
      roles: [
        {
          icon: Users,
          title: "ফিল্ড মনিটর",
          description: "স্থানীয় প্রকল্প এবং নির্বাচনী কার্যক্রম পর্যবেক্ষণ করুন",
          points: "প্রতি রিপোর্টে ১০০ পয়েন্ট",
          link: "/field-monitor",
        },
        {
          icon: Award,
          title: "প্রমাণ পর্যালোচক",
          description: "জমা দেওয়া নথি এবং প্রমাণ যাচাই করুন",
          points: "প্রতি পর্যালোচনায় ৫০ পয়েন্ট",
          link: "/evidence-reviewer",
        },
        {
          icon: Heart,
          title: "আইনি সহায়ক",
          description: "নাগরিকদের আইনি পরামর্শ এবং নির্দেশনা প্রদান করুন",
          points: "প্রতি কেসে ২০০ পয়েন্ট",
          link: "/legal-support",
        },
        {
          icon: Star,
          title: "অনুবাদক",
          description: "স্থানীয় ভাষায় তথ্য অনুবাদ করুন",
          points: "প্রতি অনুবাদে ৭৫ পয়েন্ট",
          link: "/translator",
        },
      ],
      benefits: [
        "✅ স্বীকৃত শংসাপত্র",
        "✅ মিডিয়া সনাক্তকরণ",
        "✅ মোবাইল ক্রেডিট পুরস্কার",
        "✅ জাতীয় সম্মেলনে আমন্ত্রণ",
      ],
      form: {
        name: "পূর্ণ নাম",
        email: "ইমেইল",
        phone: "ফোন নম্বর",
        district: "জেলা",
        role: "আগ্রহের ভূমিকা",
        experience: "প্রাসঙ্গিক অভিজ্ঞতা",
        commit: "আমি সপ্তাহে অন্তত ৫ ঘণ্টা অবদান রাখতে প্রতিশ্রুতিবদ্ধ",
        submit: "স্বেচ্ছাসেবক হিসেবে যোগ দিন",
      },
    },
    en: {
      title: "Community Guardian Network",
      subtitle: "Join as a volunteer to protect democratic future",
      joinNow: "Join Now",
      learnMore: "Learn More",
      roles: [
        {
          icon: Users,
          title: "Field Monitor",
          description: "Monitor local projects and election activities",
          points: "100 points per report",
          link: "/field-monitor",
        },
        {
          icon: Award,
          title: "Evidence Reviewer",
          description: "Verify submitted documents and evidence",
          points: "50 points per review",
          link: "/evidence-reviewer",
        },
        {
          icon: Heart,
          title: "Legal Helper",
          description: "Provide legal advice and guidance to citizens",
          points: "200 points per case",
          link: "/legal-support",
        },
        {
          icon: Star,
          title: "Translator",
          description: "Translate information to local languages",
          points: "75 points per translation",
          link: "/translator",
        },
      ],
      benefits: [
        "✅ Recognized certificates",
        "✅ Media recognition",
        "✅ Mobile credit rewards",
        "✅ National conference invitation",
      ],
      form: {
        name: "Full Name",
        email: "Email",
        phone: "Phone Number",
        district: "District",
        role: "Role of Interest",
        experience: "Relevant Experience",
        commit: "I commit to contributing at least 5 hours per week",
        submit: "Join as Volunteer",
      },
    },
  };

  const t = content[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: language === "bn" ? "আবেদন জমা হয়েছে!" : "Application Submitted!",
      description: language === "bn"
        ? "আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। ধন্যবাদ!"
        : "We will contact you soon. Thank you!",
      duration: 5000,
    });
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

          {/* Roles */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {t.roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <Card
                  key={index}
                  className="border-2 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
                  onClick={() => navigate(role.link)}
                >
                  <CardHeader>
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-lg text-center group-hover:text-primary transition-colors">{role.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                    <div className="text-xs font-semibold text-primary mb-4">{role.points}</div>
                    <Button variant="outline" size="sm" className="w-full">
                      {t.learnMore} →
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Benefits */}
          <Card className="border-2 bg-primary/5 mb-12">
            <CardContent className="py-8">
              <h3 className="text-2xl font-bold text-center mb-6">
                {language === "bn" ? "স্বেচ্ছাসেবক সুবিধা" : "Volunteer Benefits"}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                {t.benefits.map((benefit, index) => (
                  <div key={index} className="text-center text-sm font-medium">
                    {benefit}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Application Form */}
          <Card className="border-2 max-w-3xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl text-center">
                {language === "bn" ? "স্বেচ্ছাসেবক আবেদন ফর্ম" : "Volunteer Application Form"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">{t.form.name} *</Label>
                  <Input id="name" required />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t.form.email} *</Label>
                    <Input id="email" type="email" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t.form.phone} *</Label>
                    <Input id="phone" type="tel" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="district">{t.form.district} *</Label>
                    <Input id="district" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="role">{t.form.role} *</Label>
                    <Input id="role" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience">{t.form.experience}</Label>
                  <Textarea id="experience" rows={4} />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="commit" required />
                  <Label htmlFor="commit" className="cursor-pointer">
                    {t.form.commit}
                  </Label>
                </div>

                <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-light text-primary-foreground">
                  {t.form.submit}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default Volunteer;
