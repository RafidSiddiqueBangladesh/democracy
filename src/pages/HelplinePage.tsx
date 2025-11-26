import { Phone } from "lucide-react";
import FeaturePageLayout from "@/components/FeaturePageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/LanguageContext";

const HelplinePage = () => {
  const { language } = useLanguage();

  const content = {
    bn: {
      title: "সর্বজনীন হেল্পলাইন ১৬৯৯৯",
      description: "বাটন ফোনের জন্য টোল-ফ্রি IVR সিস্টেম - কোন ইন্টারনেট প্রয়োজন নেই।",
      sections: [
        {
          title: "সেবা ধরন",
          items: ["দুর্নীতি রিপোর্টিং", "আইনি পরামর্শ", "তথ্য অনুরোধ", "অভিযোগ নিবন্ধন"],
        },
        {
          title: "কল করার নির্দেশিকা",
          items: [
            "১৬৯৯৯ এ ডায়াল করুন",
            "আপনার ভাষা বেছে নিন",
            "সেবা নির্বাচন করুন",
            "বিস্তারিত তথ্য প্রদান করুন",
          ],
        },
      ],
      stats: [
        { value: "৬৪", label: "জেলা কভারেজ" },
        { value: "১.২M", label: "মাসিক কল" },
        { value: "৯৫%", label: "সন্তুষ্টি" },
      ],
    },
    en: {
      title: "Universal Helpline 16999",
      description: "Toll-free IVR system for button phones - no internet required.",
      sections: [
        {
          title: "Service Types",
          items: ["Corruption Reporting", "Legal Advice", "Information Requests", "Complaint Registration"],
        },
        {
          title: "How to Call",
          items: [
            "Dial 16999",
            "Select your language",
            "Choose service",
            "Provide details",
          ],
        },
      ],
      stats: [
        { value: "64", label: "District Coverage" },
        { value: "1.2M", label: "Monthly Calls" },
        { value: "95%", label: "Satisfaction" },
      ],
    },
  };

  const t = content[language];

  return (
    <FeaturePageLayout
      title={t.title}
      description={t.description}
      icon={<Phone className="h-8 w-8 text-primary-foreground" />}
    >
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto space-y-12">
          {t.sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-3xl font-bold text-foreground mb-6">{section.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.items.map((item, i) => (
                  <Card key={i}>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-3">
                        <Badge>{i + 1}</Badge>
                        <span className="text-foreground">{item}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
            {t.stats.map((stat, i) => (
              <Card key={i}>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </FeaturePageLayout>
  );
};

export default HelplinePage;
