import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import FeaturesSection from "@/components/FeaturesSection";
import NewFeatures from "@/components/NewFeatures";
import FactCheckShowcase from "@/components/FactCheckShowcase";
import DistrictRanking from "@/components/DistrictRanking";
import HelplineSection from "@/components/HelplineSection";
import DigitalLiteracy from "@/components/DigitalLiteracy";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

const Index = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero language={language} />
      <FeaturesSection language={language} />
      <NewFeatures language={language} />
      <FactCheckShowcase language={language} />
      <DistrictRanking language={language} />
      <DigitalLiteracy language={language} />
      <HelplineSection language={language} />
      <Footer />
    </div>
  );
};

export default Index;
