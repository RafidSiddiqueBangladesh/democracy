import { 
  CheckCircle2, 
  Users, 
  Zap, 
  Shield, 
  AlertTriangle, 
  Globe, 
  TrendingUp, 
  Scale,
  Eye
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

interface FeatureItem {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  color: string;
  mockData: string;
  route: string;
}

interface NewFeaturesProps {
  language: "bn" | "en";
}

const NewFeatures = ({ language }: NewFeaturesProps) => {
  const navigate = useNavigate();

  const content: Record<"bn" | "en", { title: string; subtitle: string; features: FeatureItem[] }> = {
    bn: {
      title: "উন্নত সেবাসমূহ",
      subtitle: "নাগরিক সুরক্ষা এবং স্বচ্ছতার জন্য অত্যাধুনিক সমাধান",
      features: [
        {
          icon: CheckCircle2,
          title: "কার্যক্রম যাচাই করুন",
          description: "সরকারি কর্মকাণ্ড এবং নির্ভরযোগ্যতা তাৎক্ষণিকভাবে যাচাই করুন - সম্পূর্ণ স্বচ্ছতার সাথে।",
          color: "primary",
          mockData: "৩२,১৫০ কার্যক্রম যাচাইকৃত",
          route: "/act-checking",
        },
        {
          icon: Users,
          title: "ডিজিটাল সাক্ষরতা প্রোগ্রাম",
          description: "ভোটারদের জন্য সম্পূর্ণ ডিজিটাল শিক্ষা - নিরাপদ ইন্টারনেট ব্যবহার থেকে তথ্য যাচাই পর্যন্ত।",
          color: "secondary",
          mockData: "৫६,७३५ প্রশিক্ষিত ভোটার",
          route: "/digital-literacy",
        },
        {
          icon: Zap,
          title: "নির্বাচনী স্বচ্ছতা",
          description: "সম্পূর্ণ নির্বাচনী প্রক্রিয়া, প্রতিশ্রুতি ট্র্যাকিং এবং ফলাফল বিশ্লেষণ - সবকিছু এক জায়গায়।",
          color: "success",
          mockData: "१३,८६२ প্রতিশ্রুতি ট্র্যাক করা",
          route: "/voting-literacy",
        },
        {
          icon: Shield,
          title: "নিরাপদ যোগাযোগ ও দ্রুত সাড়া",
          description: "এনক্রিপ্টেড যোগাযোগ চ্যানেল এবং জরুরি সাড়া দেওয়ার ব্যবস্থা - ২४/७ সুরক্ষা।",
          color: "info",
          mockData: "९८.७% সাড়া সময়",
          route: "/secure-communication",
        },
        {
          icon: AlertTriangle,
          title: "ডিজিটাল জালিয়াতি ও সাইবার অপরাধ",
          description: "অনলাইন প্রতারণা এবং সাইবার অপরাধ সনাক্তকরণ - নাগরিকদের রক্ষা করুন এবং সতর্ক করুন।",
          color: "alert",
          mockData: "२,४५० সতর্কতা জারি করা",
          route: "/digital-scams",
        },
        {
          icon: Globe,
          title: "স্থানীয়করণ প্ল্যাটফর্ম",
          description: "সকল তথ্য স্থানীয় ভাষায় এবং সাংস্কৃতিক প্রসঙ্গ সহ - সবার জন্য অ্যাক্সেসযোগ্য।",
          color: "warning",
          mockData: "१५ স্থানীয় ভাষা সমর্থিত",
          route: "/localization",
        },
        {
          icon: TrendingUp,
          title: "মিথ্যা তথ্য সতর্কতা",
          description: "মিথ্যা তথ্য এবং প্রচারণা রিয়েল-টাইমে শনাক্ত করুন - গণতন্ত্র রক্ষা করুন।",
          color: "secondary",
          mockData: "८,९१२ मिथ्या तथ्य ট্যাগ করা",
          route: "/disinformation",
        },
        {
          icon: Eye,
          title: "তথ্য স্বচ্ছতা ও অ্যাক্সেস",
          description: "সরকারি ডেটা এবং নির্বাচনী তথ্য সহজে অ্যাক্সেসযোগ্য এবং বিশ্লেষণযোগ্য।",
          color: "primary",
          mockData: "४५,१२३ ডেটাসেট উপলব্ধ",
          route: "/data-transparency",
        },
        {
          icon: Scale,
          title: "মিডিয়া জবাবদিহিতা ও নৈতিক প্রতিবেদন",
          description: "সাংবাদিকদের জন্য নৈতিক প্রতিবেদনের মান নিশ্চিত করুন এবং মিডিয়া জবাবদিহিতা বাড়ান।",
          color: "success",
          mockData: "१,२६७ মিডিয়া পর্যালোচনা",
          route: "/media-accountability",
        },
        {
          icon: Shield,
          title: "ডিজিটাল অধিকার ও আইনি সহায়তা নেটওয়ার্ক",
          description: "ডিজিটাল অধিকার সুরক্ষা এবং আইনি সহায়তা পেতে সরাসরি সংযোগ স্থাপন করুন।",
          color: "info",
          mockData: "७३५ আইনি পরামর্শ প্রদান করা",
          route: "/digital-rights",
        },
      ],
    },
    en: {
      title: "Enhanced Services",
      subtitle: "Cutting-edge solutions for civic protection and transparency",
      features: [
        {
          icon: CheckCircle2,
          title: "Act-Checking & Verification",
          description: "Verify government actions and accountability in real-time - complete transparency for all citizens.",
          color: "primary",
          mockData: "32,150 Acts Verified",
          route: "/act-checking",
        },
        {
          icon: Users,
          title: "Local Language Digital Literacy",
          description: "Complete digital education for voters - from safe internet use to information verification.",
          color: "secondary",
          mockData: "56,735 Voters Trained",
          route: "/digital-literacy",
        },
        {
          icon: Zap,
          title: "Voting Literacy & Election Information",
          description: "Complete election processes, promise tracking, and results analysis - all in one place.",
          color: "success",
          mockData: "13,862 Promises Tracked",
          route: "/voting-literacy",
        },
        {
          icon: Shield,
          title: "Secure Communication & Rapid Response",
          description: "Encrypted communication channels and emergency response systems - 24/7 protection.",
          color: "info",
          mockData: "98.7% Response Time",
          route: "/secure-communication",
        },
        {
          icon: AlertTriangle,
          title: "Digital Scams & Cybercrimes",
          description: "Identify and warn against online fraud and cybercrime - protect and alert citizens.",
          color: "alert",
          mockData: "2,450 Alerts Issued",
          route: "/digital-scams",
        },
        {
          icon: Globe,
          title: "Localization Platform",
          description: "All information in local languages with cultural context - accessible to everyone.",
          color: "warning",
          mockData: "15 Local Languages Supported",
          route: "/localization",
        },
        {
          icon: TrendingUp,
          title: "Disinformation Early Warning",
          description: "Real-time detection of misinformation and propaganda - safeguard democracy.",
          color: "secondary",
          mockData: "8,912 Misinformation Tagged",
          route: "/disinformation",
        },
        {
          icon: Eye,
          title: "Data Transparency & Access",
          description: "Easy access to government data and election information - searchable and analyzable.",
          color: "primary",
          mockData: "45,123 Datasets Available",
          route: "/data-transparency",
        },
        {
          icon: Scale,
          title: "Media Accountability & Ethical Reporting",
          description: "Ensure ethical reporting standards and increase media accountability for journalists.",
          color: "success",
          mockData: "1,267 Media Reviews",
          route: "/media-accountability",
        },
        {
          icon: Shield,
          title: "Digital Rights & Legal Support Network",
          description: "Digital rights protection and direct connection to legal assistance services.",
          color: "info",
          mockData: "735 Legal Consultations",
          route: "/digital-rights",
        },
      ],
    },
  };

  const t = content[language];

  const colorClasses = {
    primary: "text-primary bg-primary/10 dark:bg-primary/20",
    info: "text-info bg-info/10 dark:bg-info/20",
    warning: "text-warning bg-warning/10 dark:bg-warning/20",
    success: "text-success bg-success/10 dark:bg-success/20",
    secondary: "text-secondary bg-secondary/10 dark:bg-secondary/20",
    alert: "text-alert bg-alert/10 dark:bg-alert/20",
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background dark:bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            {t.title}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {t.features.map((feature, index) => {
            const Icon = feature.icon;
            const colorKey = feature.color as keyof typeof colorClasses;
            const route = feature.route;
            return (
              <Card 
                key={index} 
                className="border hover:shadow-lg dark:hover:shadow-xl transition-all duration-300 cursor-pointer group hover:border-primary dark:hover:border-primary"
                onClick={() => navigate(route)}
              >
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 rounded-lg ${colorClasses[colorKey]} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-sm md:text-base">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <CardDescription className="text-xs md:text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                  <div className="pt-2 border-t border-border/50 flex items-center justify-between">
                    <span className="text-xs font-semibold text-primary dark:text-primary/90">
                      {feature.mockData}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse"></div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewFeatures;
