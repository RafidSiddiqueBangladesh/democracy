import { Users } from "lucide-react";
import FeaturePageLayout from "@/components/FeaturePageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/LanguageContext";

const DigitalLiteracyPage = () => {
  const { language } = useLanguage();

  const content = {
    bn: {
      title: "ডিজিটাল সাক্ষরতা প্রোগ্রাম",
      description: "ভোটারদের জন্য সম্পূর্ণ ডিজিটাল শিক্ষা - নিরাপদ ইন্টারনেট ব্যবহার থেকে তথ্য যাচাই পর্যন্ত।",
      sections: [
        { title: "শিক্ষা বিষয়", items: ["ইন্টারনেট সুরক্ষা", "গোপনীয়তা সুরক্ষা", "তথ্য যাচাইকরণ", "ডিজিটাল অধিকার"] },
        { title: "প্রশিক্ষণ পদ্ধতি", items: ["অনলাইন কোর্স", "ভিডিও টিউটোরিয়াল", "ইন্টারেক্টিভ কুইজ", "লাইভ সেশন"] },
      ],
      stats: [
        { value: "56,735", label: "প্রশিক্ষিত ভোটার" },
        { value: "847", label: "সক্রিয় শিক্ষক" },
        { value: "৯৫%", label: "সমাপ্তির হার" },
      ],
    },
    en: {
      title: "Digital Literacy Program",
      description: "Complete digital education for voters - from safe internet use to information verification.",
      sections: [
        { title: "Topics Covered", items: ["Internet Security", "Privacy Protection", "Fact Verification", "Digital Rights"] },
        { title: "Training Methods", items: ["Online Courses", "Video Tutorials", "Interactive Quizzes", "Live Sessions"] },
      ],
      stats: [
        { value: "56,735", label: "Voters Trained" },
        { value: "847", label: "Active Instructors" },
        { value: "95%", label: "Completion Rate" },
      ],
    },
  };

  const t = content[language];

  return (
    <FeaturePageLayout
      title={t.title}
      description={t.description}
      icon={<Users className="h-8 w-8 text-primary-foreground" />}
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

          {/* Micro-features */}
          <div className="pt-12 border-t border-border">
            <h3 className="text-2xl font-bold mb-4">{language === "bn" ? "প্রশিক্ষণ বৈশিষ্ট্য" : "Training Features"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(language === "bn" ? [
                "✅ মাইক্রো-লেসন (২–৩ মিনিট): কম সाक्षরতার ব্যবহারকারীদের জন্য",
                "✅ বাটন-ফোন অডিও লেসন (IVR)",
                "✅ প্রবীণ মোড: ধীর অডিও + ভিজ্যুয়াল আইকন",
                "✅ সমাপ্তি সার্টিফিকেট",
                "✅ জেলার ভিত্তিতে সাক্ষরতা স্কোরবোর্ড",
              ] : [
                "✅ Micro-Lessons (2–3 min): Designed for low literacy users",
                "✅ Button-Phone Audio Lessons (IVR)",
                "✅ Elderly Mode: Slow audio + visual icons",
                "✅ Completion Certificates",
                "✅ District-wise Literacy Scoreboard",
              ]).map((item, i) => (
                <Card key={i}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3">
                      <Badge className="mt-1">{i + 1}</Badge>
                      <p className="text-foreground">{item}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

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

export default DigitalLiteracyPage;
