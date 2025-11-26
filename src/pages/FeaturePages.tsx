import { Shield, AlertTriangle, Globe, TrendingUp, Eye, Scale } from "lucide-react";
import FeaturePageLayout from "@/components/FeaturePageLayout";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/LanguageContext";

type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const CreateSimplePage = (
  routePath: string,
  Icon: IconComponent,
  titleBn: string,
  titleEn: string,
  descBn: string,
  descEn: string,
  statsBn: { value: string; label: string }[],
  statsEn: { value: string; label: string }[],
  featuresBn: string[] = [],
  featuresEn: string[] = []
) => {
  const Component: React.FC = () => {
    const { language } = useLanguage();

    const content = {
      bn: { title: titleBn, description: descBn, stats: statsBn, features: featuresBn },
      en: { title: titleEn, description: descEn, stats: statsEn, features: featuresEn },
    } as const;

    const t = content[language as "bn" | "en"];

    return (
      <FeaturePageLayout
        title={t.title}
        description={t.description}
        icon={<Icon className="h-8 w-8 text-primary-foreground" />}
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

            {t.features.length > 0 && (
              <div className="pt-8 border-t border-border">
                <h3 className="text-2xl font-bold mb-4">{language === "bn" ? "বৈশিষ্ট্যসমূহ" : "Key Features"}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {t.features.map((f, i) => (
                    <Card key={i}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-3">
                          <Badge className="mt-1">{i + 1}</Badge>
                          <p className="text-foreground">{f}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </FeaturePageLayout>
    );
  };

  return Component;
};

export const SecureCommPage = CreateSimplePage(
  "/secure-communication",
  Shield,
  "নিরাপদ যোগাযোগ ও দ্রুত সাড়া",
  "Secure Communication & Rapid Response",
  "এনক্রিপ্টেড যোগাযোগ চ্যানেল এবং জরুরি সাড়া দেওয়ার ব্যবস্থা।",
  "Encrypted communication channels and emergency response systems.",
  [
    { value: "98.7%", label: "সাড়া সময়" },
    { value: "2.4 মিনিট", label: "গড় প্রতিক্রিয়া" },
    { value: "২৪/৭", label: "সক্রিয় সহায়তা" },
  ],
  [
    { value: "98.7%", label: "Response Time" },
    { value: "2.4 min", label: "Avg Response" },
    { value: "24/7", label: "Active Support" },
  ],
  [
    "✅ ওয়ান-ট্যাপ প্যানিক বটন",
    "✅ জরুরি প্রমাণ আপলোড (স্বয়ংক্রিয় এনক্রিপ্টেড)",
    "✅ বিশ্বস্ত কন্ট্যাক্ট বিজ্ঞপ্তি সিস্টেম",
    "✅ নির্যাতন ও হুমকি লগিং",
    "✅ স্বেচ্ছাসেবী দ্রুত-সাড়া দল"
  ],
  [
    "✅ One-Tap Panic Button",
    "✅ Emergency Evidence Upload (auto-encrypted)",
    "✅ Trusted Contact Alert System",
    "✅ Abuse & Threat Logging",
    "✅ Volunteer Rapid-Response Teams"
  ]
);

export const DigitalScamsPage = CreateSimplePage(
  "/digital-scams",
  AlertTriangle,
  "ডিজিটাল জালিয়াতি ও সাইবার অপরাধ",
  "Digital Scams & Cybercrimes",
  "অনলাইন প্রতারণা এবং সাইবার অপরাধ সনাক্তকরণ।",
  "Identify and warn against online fraud and cybercrime.",
  [
    { value: "2,450", label: "সতর্কতা জারি করা" },
    { value: "৮৭%", label: "সম্ভাব্যতা" },
    { value: "1.2K", label: "ব্যবহারকারী সংরক্ষিত" },
  ],
  [
    { value: "2,450", label: "Alerts Issued" },
    { value: "87%", label: "Accuracy" },
    { value: "1.2K", label: "Users Protected" },
  ],
  [
    "✅ লাইভ স্ক্যাম মানচিত্র (জেলা ভিত্তিতে)",
    "✅ SMS স্ক্যাম ফরওয়ার্ডিং (বাটন-ফোন সামঞ্জস্যপূর্ণ)",
    "✅ প্রতারণা নম্বর ডাটাবেস",
    "✅ WhatsApp / Facebook স্ক্যাম চেকার",
    "✅ নতুন স্ক্যামের জন্য অটো সতর্কতা"
  ],
  [
    "✅ Live Scam Map (by district)",
    "✅ SMS Scam Forwarding (Button-phone compatible)",
    "✅ Fraud Number Database",
    "✅ WhatsApp / Facebook Scam Checker",
    "✅ Auto Alerts for New Scams"
  ]
);

export const LocalizationPage = CreateSimplePage(
  "/localization",
  Globe,
  "স্থানীয়করণ প্ল্যাটফর্ম",
  "Localization Platform",
  "সকল তথ্য স্থানীয় ভাষায় এবং সাংস্কৃতিক প্রসঙ্গ সহ।",
  "All information in local languages with cultural context.",
  [
    { value: "15", label: "স্থানীয় ভাষা" },
    { value: "৬৪", label: "জেলা" },
    { value: "১০০%", label: "কভারেজ" },
  ],
  [
    { value: "15", label: "Local Languages" },
    { value: "64", label: "Districts" },
    { value: "100%", label: "Coverage" },
  ],
  [
    "✅ উপভাষা-ভিত্তিক UI (Sylheti, Rohingya, Chittagonian)",
    "✅ ভয়েস-ফার্স্ট নেভিগেশন",
    "✅ সাংস্কৃতিক উদাহরণ ও দৃশ্যকল্প",
    "✅ অফলাইন কনটেন্ট ডাউনলোড",
    "✅ NGO-নেতৃত্বে অনুবাদ রিভিউ"
  ],
  [
    "✅ Dialect-specific UI (Sylheti, Rohingya, Chittagonian)",
    "✅ Voice-First Navigation",
    "✅ Cultural Examples & Scenarios",
    "✅ Offline Content Download",
    "✅ NGO-led Translation Review"
  ]
);

export const DisinformationPage = CreateSimplePage(
  "/disinformation",
  TrendingUp,
  "মিথ্যা তথ্য সতর্কতা",
  "Disinformation Early Warning",
  "মিথ্যা তথ্য এবং প্রচারণা রিয়েল-টাইমে শনাক্ত করুন।",
  "Real-time detection of misinformation and propaganda.",
  [
    { value: "8,912", label: "মিথ্যা তথ্য ট্যাগ" },
    { value: "৯১%", label: "নির্ভুলতা" },
    { value: "২.৫K", label: "ব্যবহারকারী অবগত" },
  ],
  [
    { value: "8,912", label: "Misinformation Tagged" },
    { value: "91%", label: "Accuracy" },
    { value: "2.5K", label: "Users Informed" },
  ],
  [
    "✅ ভাইরাল কনটেন্ট ওয়াচলিস্ট",
    "✅ নির্বাচনকালীন ঝুঁকি সিগন্যাল",
    "✅ বট নেটওয়ার্ক সনাক্তকরণ",
    "✅ জিও-লোকালাইজড মিথ্যা সংবাদ সতর্কতা",
    "✅ পাবলিক রুমর সেভারিটি মিটার"
  ],
  [
    "✅ Viral Content Watchlist",
    "✅ Election-Period Risk Signals",
    "✅ Bot Network Detection",
    "✅ Geo-localized False News Alerts",
    "✅ Public Rumor Severity Meter"
  ]
);

export const DataTransparencyPage = CreateSimplePage(
  "/data-transparency",
  Eye,
  "তথ্য স্বচ্ছতা ও অ্যাক্সেস",
  "Data Transparency & Access",
  "সরকারি ডেটা এবং নির্বাচনী তথ্য সহজে অ্যাক্সেসযোগ্য।",
  "Easy access to government data and election information.",
  [
    { value: "45,123", label: "ডেটাসেট" },
    { value: "২.১M", label: "ডেটা পয়েন্ট" },
    { value: "৯৯.৯%", label: "আপটাইম" },
  ],
  [
    { value: "45,123", label: "Datasets" },
    { value: "2.1M", label: "Data Points" },
    { value: "99.9%", label: "Uptime" },
  ],
  [
    "✅ সহজ ডেটা এক্সপ্লোরার (No Excel needed)",
    "✅ CSV / PDF / অডিও সামারি ডাউনলোড",
    "✅ “Explain This Data” AI বোতাম",
    "✅ জেলা তুলনা চার্ট",
    "✅ FOI / RTI অনুরোধ জেনারেটর"
  ],
  [
    "✅ Simple Data Explorer (No Excel Needed)",
    "✅ Download in CSV / PDF / Audio Summary",
    "✅ “Explain This Data” AI Button",
    "✅ District Comparison Charts",
    "✅ FOI / RTI Request Generator"
  ]
);

export const MediaAccountabilityPage = CreateSimplePage(
  "/media-accountability",
  Scale,
  "মিডিয়া জবাবদিহিতা",
  "Media Accountability & Ethical Reporting",
  "সাংবাদিকদের জন্য নৈতিক প্রতিবেদনের মান।",
  "Ensure ethical reporting standards for journalists.",
  [
    { value: "1,267", label: "পর্যালোচনা" },
    { value: "৮৬%", label: "সম্মতি" },
    { value: "৩৫০", label: "সংবাদ সংস্থা" },
  ],
  [
    { value: "1,267", label: "Reviews" },
    { value: "86%", label: "Compliance" },
    { value: "350", label: "News Outlets" },
  ],
  [
    "✅ Fact-Check ব্যাজ যাচাই করা মিডিয়া জন্য",
    "✅ সংশোধন হিস্ট্রি ট্র্যাকার",
    "✅ সংঘাত-স্বার্থ ঘোষণাপত্র",
    "✅ পাবলিক ক্রেডিবিলিটি স্কোর",
    "✅ শ্রেষ্ঠ নৈতিকতা পুরস্কার (বার্ষিক)"
  ],
  [
    "✅ Fact-Check Badge for Verified Media",
    "✅ Correction History Tracker",
    "✅ Conflict-of-Interest Declarations",
    "✅ Public Credibility Score",
    "✅ Best Ethics Awards (Annual)"
  ]
);

export const DigitalRightsPage = CreateSimplePage(
  "/digital-rights",
  Shield,
  "ডিজিটাল অধিকার ও আইনি সহায়তা",
  "Digital Rights & Legal Support Network",
  "ডিজিটাল অধিকার সুরক্ষা এবং আইনি সহায়তা।",
  "Digital rights protection and legal assistance services.",
  [
    { value: "735", label: "আইনি পরামর্শ" },
    { value: "১২০", label: "আইনজীবী" },
    { value: "৯২%", label: "সমাধান হার" },
  ],
  [
    { value: "735", label: "Legal Consultations" },
    { value: "120", label: "Lawyers" },
    { value: "92%", label: "Resolution Rate" },
  ],
  [
    "✅ AI রাইটস এক্সপ্লেইনার (সহজ বাংলা)",
    "✅ থ্রেট রিপোর্টিং ও কেস ট্র্যাকিং",
    "✅ ডিজিটাল প্রমাণ সংরক্ষণ",
    "✅ জেলা ভিত্তিক আইনজীবী মিলিং",
    "✅ জরুরি আইনি হটলাইন"
  ],
  [
    "✅ AI Rights Explainer (Simple Bangla)",
    "✅ Threat Reporting & Case Tracking",
    "✅ Digital Evidence Preservation",
    "✅ Lawyer Matchmaking by District",
    "✅ Emergency Legal Hotline"
  ]
);
