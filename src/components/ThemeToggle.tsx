import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ThemeToggleProps {
  theme: "light" | "dark";
  onToggle: () => void;
}

const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => {
  return (
    <Button
      variant="outline"
      size="icon"
      onClick={onToggle}
      className={`fixed top-20 right-4 z-50 rounded-full shadow-lg transition-colors duration-300
        ${theme === "dark" ? "bg-gray-800 text-yellow-400" : "bg-white text-gray-800"}`}
      aria-label="Toggle theme"
    >
      <div className="transition-transform duration-300 transform">
        {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </div>
    </Button>
  );
};

export default ThemeToggle;
