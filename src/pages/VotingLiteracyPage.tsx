import { Zap } from "lucide-react";
import FeaturePageLayout from "@/components/FeaturePageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/LanguageContext";

const VotingLiteracyPage = () => {
  const { language } = useLanguage();

  const content = {
    bn: {
      title: "নির্বাচনী স্বচ্ছতা এবং ভোটার শিক্ষা",
      description: "সম্পূর্ণ নির্বাচনী প্রক্রিয়া, প্রতিশ্রুতি ট্র্যাকিং এবং ফলাফল বিশ্লেষণ।",
      stats: [
        { value: "13,862", label: "প্রতিশ্রুতি ট্র্যাক করা" },
        { value: "648", label: "প্রার্থী" },
        { value: "100%", label: "স্বচ্ছতা কভারেজ" },
      ],
    },
    en: {
      title: "Voting Literacy & Election Information",
      description: "Complete election processes, promise tracking, and results analysis.",
      stats: [
        { value: "13,862", label: "Promises Tracked" },
        { value: "648", label: "Candidates" },
        { value: "100%", label: "Transparency Coverage" },
      ],
    },
  };

  const t = content[language];

  return (
    <FeaturePageLayout
      title={t.title}
      description={t.description}
      icon={<Zap className="h-8 w-8 text-primary-foreground" />}
    >
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {t.stats.map((stat, i) => (
              <Card key={i}>
                <CardContent className="pt-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Voting Tools */}
          <div className="pt-8 border-t border-border">
            <h3 className="text-2xl font-bold mb-4">{language === "bn" ? "ভোট সংক্রান্ত সরঞ্জাম" : "Voting Tools"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(language === "bn" ? [
                "✅ আমি কি যোগ্য? চেকার",
                "✅ পোলিং সেন্টার লোকেটর",
                "✅ ভোট প্রক্রিয়া সিমুলেটর",
                "✅ প্রার্থী প্রতিশ্রুতি তুলনা টুল",
                "✅ নির্বাচনোত্তর কর্মক্ষমতা ট্র্যাকার",
              ] : [
                "✅ “Am I Eligible?” Checker",
                "✅ Polling Center Locator",
                "✅ Vote Process Simulator",
                "✅ Candidate Promise Comparator",
                "✅ Post-Election Performance Tracker",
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
        </div>
      </section>
    </FeaturePageLayout>
  );
};

export default VotingLiteracyPage;
