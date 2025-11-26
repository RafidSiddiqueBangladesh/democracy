import { CheckCircle2 } from "lucide-react";
import FeaturePageLayout from "@/components/FeaturePageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/context/LanguageContext";

const ActCheckingPage = () => {
  const { language } = useLanguage();

  const content = {
    bn: {
      title: "কার্যক্রম যাচাই এবং যাচাইকরণ",
      description: "সরকারি কর্মকাণ্ড এবং নির্ভরযোগ্যতা তাৎক্ষণিকভাবে যাচাই করুন - সম্পূর্ণ স্বচ্ছতার সাথে।",
      sections: [
        {
          title: "কি কার্যকর?",
          description: "আমাদের প্ল্যাটফর্ম বিভিন্ন সরকারি কার্যক্রম যাচাই করে",
          items: [
            "আইন এবং নীতি বাস্তবায়ন",
            "বাজেট বরাদ্দ এবং ব্যয়",
            "প্রকল্প সম্পাদন অগ্রগতি",
            "সিদ্ধান্ত গ্রহণ প্রক্রিয়া",
          ],
        },
        {
          title: "কিভাবে কাজ করে?",
          description: "তিন-পর্যায়ের যাচাইকরণ প্রক্রিয়া",
          items: [
            "🔍 ডেটা সংগ্রহ - সরকারি উৎস থেকে",
            "🤖 এআই বিশ্লেষণ - নিদর্শন এবং অসামঞ্জস্য সনাক্ত করতে",
            "👥 মানব যাচাইকরণ - বিশেষজ্ঞদের দ্বারা পর্যালোচনা",
          ],
        },
        {
          title: "সাম্প্রতিক যাচাইকরণ",
          description: "সর্বশেষ যাচাইকৃত কার্যক্রম",
          items: [
            "স্বাস্থ্য খাত বাজেট ২০২৪",
            "শিক্ষা প্রকল্প রোলআউট",
            "অবকাঠামো উন্নয়ন অগ্রগতি",
          ],
        },
      ],
    },
    en: {
      title: "Act-Checking & Verification",
      description: "Verify government actions and accountability in real-time - complete transparency for all citizens.",
      sections: [
        {
          title: "What Gets Checked?",
          description: "Our platform verifies various government actions",
          items: [
            "Law and policy implementation",
            "Budget allocation and spending",
            "Project execution progress",
            "Decision-making processes",
          ],
        },
        {
          title: "How It Works?",
          description: "Three-stage verification process",
          items: [
            "🔍 Data Collection - from government sources",
            "🤖 AI Analysis - to identify patterns and discrepancies",
            "👥 Human Verification - review by experts",
          ],
        },
        {
          title: "Recent Verifications",
          description: "Latest verified government actions",
          items: [
            "Health Sector Budget 2024",
            "Education Project Rollout",
            "Infrastructure Development Progress",
          ],
        },
      ],
    },
  };

  const t = content[language];

  return (
    <FeaturePageLayout
      title={t.title}
      description={t.description}
      icon={<CheckCircle2 className="h-8 w-8 text-primary-foreground" />}
    >
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-6xl mx-auto space-y-12">
          {t.sections.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-3xl font-bold text-foreground mb-2">{section.title}</h2>
              <p className="text-muted-foreground mb-6">{section.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.items.map((item, i) => (
                  <Card key={i} className="hover:shadow-lg transition-shadow dark:hover:shadow-xl">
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
          ))}

          {/* Platform Features (detailed) */}
          <div className="pt-12 border-t border-border">
            <h3 className="text-2xl font-bold mb-4">{language === "bn" ? "বৈশিষ্ট্যসমূহ" : "Platform Features"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(language === "bn" ? [
                "✅ পলিসি ট্র্যাকার: সরকারের প্রতিশ্রুতি → অগ্রগতি → ফলাফল",
                "✅ এভিডেন্স লকার: RTI উত্তর, গেজেট, বাজেট দাবি সংযুক্ত",
                "✅ টাইমলাইন ভিউ: বাস্তবায়িত কর্ম বনাম প্রতিশ্রুতির তারিখ",
                "✅ ক্রাউড যাচাইকরণ: নাগরিকরা প্রমাণ (ছবি/অডিও) আপলোড করতে পারে",
                "✅ ট্রাস্ট স্কোর: মন্ত্রণালয়/এজেন্সির নির্ভরযোগ্যতা সূচক",
              ] : [
                "✅ Policy Tracker: Government promises → progress → outcome",
                "✅ Evidence Locker: RTI replies, gazettes, budgets linked to claims",
                "✅ Timeline View: Action taken vs. promised date",
                "✅ Crowd Verification: Citizens upload proof (photo/audio)",
                "✅ Trust Score: Ministry/agency reliability index",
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

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-border">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl text-primary">32,150</CardTitle>
                <CardDescription>কার্যক্রম যাচাইকৃত</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl text-success">৯৮.৫%</CardTitle>
                <CardDescription>নির্ভুলতার হার</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl text-info">৬৪</CardTitle>
                <CardDescription>জেলা কভারেজ</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </FeaturePageLayout>
  );
};

export default ActCheckingPage;
