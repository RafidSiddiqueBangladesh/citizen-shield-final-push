import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

interface FooterProps {
  language: "bn" | "en";
}

const Footer = ({ language }: FooterProps) => {
  const content = {
    bn: {
      tagline: "স্বচ্ছতা, জবাবদিহিতা, সুরক্ষা",
      about: "সম্পর্কে",
      aboutText: "আমরা বাংলাদেশে নাগরিক সুরক্ষা, নির্বাচনী সততা এবং দুর্নীতি প্রতিরোধের জন্য একটি জাতীয় প্ল্যাটফর্ম।",
      quickLinks: "দ্রুত লিংক",
      legal: "আইনি",
      contact: "যোগাযোগ",
      links: [
        { label: "সত্য যাচাই", to: "/fact-check" },
        { label: "জেলা র‍্যাঙ্কিং", to: "/rankings" },
        { label: "শিক্ষা কেন্দ্র", to: "/learning" },
        { label: "হেল্পলাইন", to: "/#helpline" },
        { label: "টেন্ডার", to: "/tenders" },
        { label: "স্বেচ্ছাসেবক", to: "/volunteer" },
      ],
      legalLinks: {
        privacy: "গোপনীয়তা নীতি",
        terms: "শর্তাবলী",
        transparency: "স্বচ্ছতা রিপোর্ট",
        security: "নিরাপত্তা",
      },
      copyright: "© ২০২৫ নিরাপদ ডিজিটাল গণতন্ত্র। সর্বস্বত্ব সংরক্ষিত।",
    },
    en: {
      tagline: "Transparency, Accountability, Protection",
      about: "About",
      aboutText: "We are a national platform for civic protection, election integrity, and anti-corruption in Bangladesh.",
      quickLinks: "Quick Links",
      legal: "Legal",
      contact: "Contact",
      links: [
        { label: "Fact Checking", to: "/fact-check" },
        { label: "District Ranking", to: "/rankings" },
        { label: "Learning Center", to: "/learning" },
        { label: "Helpline", to: "/#helpline" },
        { label: "Tenders", to: "/tenders" },
        { label: "Volunteer", to: "/volunteer" },
      ],
      legalLinks: {
        privacy: "Privacy Policy",
        terms: "Terms of Service",
        transparency: "Transparency Report",
        security: "Security",
      },
      copyright: "© 2025 Safe Digital Democracy. All rights reserved.",
    },
  };

  const t = content[language];

  return (
    <footer className="bg-foreground text-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">16999</span>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              {t.aboutText}
            </p>
            <p className="text-xs text-background/60 italic">
              {t.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              {t.links.map((link, index) => (
                <li key={index}>
                  <Link to={link.to} className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.legal}</h3>
            <ul className="space-y-2">
              {Object.values(t.legalLinks).map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-sm text-background/70 hover:text-primary transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t.contact}</h3>
            <div className="space-y-3 text-sm text-background/70">
              <div>
                <p className="font-semibold text-background mb-1">{language === "bn" ? "হেল্পলাইন" : "Helpline"}</p>
                <p className="text-xl font-bold text-primary">16999</p>
              </div>
              <div>
                <p className="font-semibold text-background mb-1">{language === "bn" ? "ইমেইল" : "Email"}</p>
                <a href="mailto:contact@safedigitalbd.org" className="hover:text-primary transition-colors">
                  contact@safedigitalbd.org
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8">
          <div className="text-center text-sm text-background/60">
            {t.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
