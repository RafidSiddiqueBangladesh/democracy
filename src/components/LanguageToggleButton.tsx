import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const LanguageToggleButton = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="rounded-full border-border hover:bg-primary/10 dark:hover:bg-primary/20 transition-all font-semibold"
      title={language === "bn" ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
    >
      {language === "bn" ? "EN" : "বাংলা"}
    </Button>
  );
};

export default LanguageToggleButton;
