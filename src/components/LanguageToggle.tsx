import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

interface LanguageToggleProps {
  language: "bn" | "en";
  onToggle: () => void;
}

const LanguageToggle = ({ language, onToggle }: LanguageToggleProps) => {
  return (
    <div className="fixed top-4 right-4 z-50">
      <Button
        onClick={onToggle}
        variant="outline"
        size="sm"
        className="gap-2 bg-card shadow-lg hover:shadow-xl transition-all"
      >
        <Globe className="h-4 w-4" />
        {language === "bn" ? "English" : "বাংলা"}
      </Button>
    </div>
  );
};

export default LanguageToggle;
