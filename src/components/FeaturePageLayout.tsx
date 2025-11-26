import { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface FeaturePageProps {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
}

const FeaturePageLayout = ({ title, description, icon, children }: FeaturePageProps) => {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-secondary py-12 px-4 sm:px-6 lg:px-8 text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="mb-6 text-primary-foreground hover:bg-primary-foreground/20">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {language === "bn" ? "ফিরে যান" : "Back"}
            </Button>
          </Link>
          
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-lg bg-primary-foreground/20 flex items-center justify-center">
              {icon}
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-bold mb-4">{title}</h1>
              <p className="text-lg sm:text-xl text-primary-foreground/90 max-w-3xl">
                {description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default FeaturePageLayout;
