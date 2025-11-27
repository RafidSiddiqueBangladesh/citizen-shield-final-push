import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Shield, ArrowRight } from "lucide-react";

interface HeroProps {
  language: "bn" | "en";
}

const Hero = ({ language }: HeroProps) => {
  const content = {
    bn: {
      badge: "নাগরিক সুরক্ষা ও স্বচ্ছতা",
      title: "নিরাপদ ডিজিটাল গণতন্ত্র",
      subtitle: "বাংলাদেশের জন্য",
      description: "দুর্নীতি প্রতিরোধ, নির্বাচনী স্বচ্ছতা এবং নাগরিক সুরক্ষার জন্য জাতীয় প্ল্যাটফর্ম। সত্য যাচাই থেকে শুরু করে জবাবদিহিতা পর্যন্ত - আমরা বাংলাদেশের গণতান্ত্রিক ভবিষ্যৎ রক্ষা করি।",
      reportBtn: "দুর্নীতি রিপোর্ট করুন",
      learnBtn: "আরও জানুন",
      stats: [
        { value: "৬৪", label: "জেলা কভারেজ" },
        { value: "১৬৯৯৯", label: "টোল-ফ্রি হেল্পলাইন" },
        { value: "২৪/৭", label: "সক্রিয় মনিটরিং" },
      ],
    },
    en: {
      badge: "Civic Protection & Transparency",
      title: "Safe Digital Democracy",
      subtitle: "For Bangladesh",
      description: "National platform for anti-corruption, election integrity, and citizen protection. From fact-checking to accountability - we safeguard Bangladesh's democratic future.",
      reportBtn: "Report Corruption",
      learnBtn: "Learn More",
      stats: [
        { value: "64", label: "District Coverage" },
        { value: "16999", label: "Toll-Free Helpline" },
        { value: "24/7", label: "Active Monitoring" },
      ],
    },
  };

  const t = content[language];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20">
            <Shield className="h-4 w-4 text-primary-foreground" />
            <span className="text-sm font-medium text-primary-foreground">{t.badge}</span>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground tracking-tight">
              {t.title}
            </h1>
            <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-primary-foreground/90">
              {t.subtitle}
            </p>
          </div>

          {/* Description */}
          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-primary-foreground/80 leading-relaxed">
            {t.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/report">
              <Button size="lg" className="bg-alert hover:bg-alert/90 text-alert-foreground font-semibold shadow-lg hover:shadow-xl transition-all group">
                {t.reportBtn}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/fact-check">
              <Button size="lg" variant="outline" className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20 font-semibold">
                {t.learnBtn}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center space-y-2">
                <div className="text-3xl sm:text-4xl font-bold text-primary-foreground">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-primary-foreground/70 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
