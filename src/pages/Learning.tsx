import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import DigitalLiteracy from "@/components/DigitalLiteracy";

const Learning = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <DigitalLiteracy language={language} />
      <Footer />
    </div>
  );
};

export default Learning;
