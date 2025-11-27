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
            className="fixed top-20 right-4 z-50 rounded-full shadow-lg"
            aria-label="Toggle theme"
        >
            {theme === "light" ? (
                <Moon className="h-5 w-5" />
            ) : (
                <Sun className="h-5 w-5" />
            )}
        </Button>
    );
};

export default ThemeToggle;
