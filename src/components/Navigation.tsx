import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Shield } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import LanguageToggleButton from "@/components/LanguageToggleButton";
import { useLanguage } from "@/context/LanguageContext";

const Navigation = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const content = {
    bn: {
      home: "হোম",
      factCheck: "সত্য যাচাই",
      ranking: "জেলা র‍্যাঙ্কিং",
      learning: "শিক্ষা কেন্দ্র",
      tenders: "টেন্ডার",
      volunteer: "স্বেচ্ছাসেবক",
      report: "রিপোর্ট করুন",
    },
    en: {
      home: "Home",
      factCheck: "Fact Check",
      ranking: "Rankings",
      learning: "Learning",
      tenders: "Tenders",
      volunteer: "Volunteer",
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
    { to: "/volunteer", label: t.volunteer },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <Shield className="h-8 w-8 text-primary" />
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none">16999</span>
              <span className="text-xs text-muted-foreground">Safe Democracy BD</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-4">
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
              <Button size="sm" className="bg-alert hover:bg-alert/90 text-alert-foreground">
                {t.report}
              </Button>
            </Link>
            <LanguageToggleButton />
            <ThemeToggle />
          </div>

          {/* Mobile Navigation & Theme Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <LanguageToggleButton />
            <ThemeToggle />
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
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
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
