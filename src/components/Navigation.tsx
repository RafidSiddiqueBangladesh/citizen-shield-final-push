import { useState } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { Menu, Shield } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface NavigationProps {
  language: "bn" | "en";
}

const Navigation = ({ language }: NavigationProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const content = {
    bn: {
      home: "হোম",
      factCheck: "সত্য যাচাই",
      ranking: "জেলা র‍্যাঙ্কিং",
      learning: "শিক্ষা কেন্দ্র",
      tenders: "টেন্ডার",
      volunteer: "স্বেচ্ছাসেবক",
      marketplace: "মার্কেটপ্লেস",
      report: "রিপোর্ট করুন",
    },
    en: {
      home: "Home",
      factCheck: "Fact Check",
      ranking: "Rankings",
      learning: "Learning",
      tenders: "Tenders",
      volunteer: "Volunteer",
      marketplace: "Marketplace",
      report: "Report",
    },
  };

  const t = content[language];

  const links = [
    { to: "/", label: t.home },
    { to: "/fact-check", label: t.factCheck },
    { to: "/rankings", label: t.ranking },
    { to: "/learning", label: t.learning },
    { to: "/tenders", label: t.tenders },
    { to: "/marketplace", label: t.marketplace },
    { to: "/volunteer", label: t.volunteer }, // ✅ FINAL FIX
  ];

  return (
    <nav className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Shield className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none">16999</span>
              <span className="text-xs text-muted-foreground">
                Safe Democracy BD
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <Link to="/report">
              <Button
                size="sm"
                className="bg-alert hover:bg-alert/90 text-alert-foreground"
              >
                {t.report}
              </Button>
            </Link>

            <AuthButtons />
          </div>

          {/* Mobile Nav */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>

            <SheetContent side="right" className="w-64">
              <div className="flex flex-col gap-4 mt-8">
                {links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
                  >
                    {link.label}
                  </Link>
                ))}

                <Link to="/report" onClick={() => setIsOpen(false)}>
                  <Button className="w-full bg-alert hover:bg-alert/90 text-alert-foreground">
                    {t.report}
                  </Button>
                </Link>

                <div className="mt-2">
                  <AuthButtons mobile onClose={() => setIsOpen(false)} />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

/* ---------------- AUTH BUTTONS ---------------- */

const AuthButtons: React.FC<{
  mobile?: boolean;
  onClose?: () => void;
}> = ({ mobile = false, onClose }) => {
  const { user, logout } = useAuth();

  if (user) {
    return (
      <div
        className={mobile ? "flex flex-col gap-2" : "flex items-center gap-3"}
      >
        <span className="text-sm">{user.name}</span>
        <Link to="/">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              logout();
              onClose && onClose();
            }}
          >
            Logout
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div
      className={mobile ? "flex flex-col gap-2" : "flex items-center gap-3"}
    >
      <Link to="/login">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onClose && onClose()}
        >
          Login
        </Button>
      </Link>
      <Link to="/signup">
        <Button size="sm" onClick={() => onClose && onClose()}>
          Sign up
        </Button>
      </Link>
    </div>
  );
};
