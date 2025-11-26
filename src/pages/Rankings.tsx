import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DistrictRanking from "@/components/DistrictRanking";
import { useLanguage } from "@/context/LanguageContext";

const Rankings = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <DistrictRanking language={language} />
      <Footer />
    </div>
  );
};

export default Rankings;
