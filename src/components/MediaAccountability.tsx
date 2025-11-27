import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Newspaper, Star } from "lucide-react";
import { Award, AlertTriangle } from "lucide-react";

// Rating type
type Rating = "excellent" | "good" | "needsImprovement";

// RatingColors type
type RatingColors = {
  [key in Rating]: string;
};

// Media outlet interface
interface MediaOutlet {
  id: number;
  name: string;
  type: string;
  credibility: number;
  accuracy: number;
  ethics: number;
  rating: Rating;
}

// Content translations interface
interface ContentTranslations {
  title: string;
  subtitle: string;
  credibilityScore: string;
  factCheckAccuracy: string;
  ethicalStandards: string;
  topRated: string;
  needsImprovement: string;
  outlets: MediaOutlet[];
}

// Props for main component
interface MediaAccountabilityProps {
  language: "bn" | "en";
}

// Props for outlet card
interface MediaOutletCardProps {
  outlet: MediaOutlet;
  language: "bn" | "en";
  t: ContentTranslations;
  ratingColors: RatingColors;
  getScoreColor: (score: number) => string;
}

const MediaAccountability = ({ language }: MediaAccountabilityProps) => {
  const navigate = useNavigate();

  const content: Record<"bn" | "en", ContentTranslations> = {
    bn: {
      title: "মিডিয়া জবাবদিহিতা ও নৈতিক প্রতিবেদন",
      subtitle: "সাংবাদিকতার মান পর্যবেক্ষণ এবং মিডিয়া বিশ্বাসযোগ্যতা ট্র্যাকিং",
      credibilityScore: "বিশ্বাসযোগ্যতা স্কোর",
      factCheckAccuracy: "সত্য যাচাই নির্ভুলতা",
      ethicalStandards: "নৈতিক মান",
      topRated: "শীর্ষ রেটেড",
      needsImprovement: "উন্নতি প্রয়োজন",
      outlets: [
        { id: 1, name: "প্রথম আলো", type: "সংবাদপত্র", credibility: 92, accuracy: 95, ethics: 90, rating: "excellent" },
        { id: 2, name: "দৈনিক ইত্তেফাক", type: "সংবাদপত্র", credibility: 88, accuracy: 90, ethics: 87, rating: "excellent" },
        { id: 3, name: "বিডিনিউজ২৪", type: "অনলাইন", credibility: 85, accuracy: 88, ethics: 84, rating: "good" },
        { id: 4, name: "সময় টিভি", type: "টেলিভিশন", credibility: 78, accuracy: 80, ethics: 76, rating: "good" },
        { id: 5, name: "নিউজ পোর্টাল এক্স", type: "অনলাইন", credibility: 62, accuracy: 65, ethics: 60, rating: "needsImprovement" },
      ],
    },
    en: {
      title: "Media Accountability and Ethical Reporting",
      subtitle: "Monitoring journalism standards and tracking media credibility",
      credibilityScore: "Credibility Score",
      factCheckAccuracy: "Fact-Check Accuracy",
      ethicalStandards: "Ethical Standards",
      topRated: "Top Rated",
      needsImprovement: "Needs Improvement",
      outlets: [
        { id: 1, name: "Prothom Alo", type: "Newspaper", credibility: 92, accuracy: 95, ethics: 90, rating: "excellent" },
        { id: 2, name: "Daily Ittefaq", type: "Newspaper", credibility: 88, accuracy: 90, ethics: 87, rating: "excellent" },
        { id: 3, name: "BDNews24", type: "Online", credibility: 85, accuracy: 88, ethics: 84, rating: "good" },
        { id: 4, name: "Somoy TV", type: "Television", credibility: 78, accuracy: 80, ethics: 76, rating: "good" },
        { id: 5, name: "News Portal X", type: "Online", credibility: 62, accuracy: 65, ethics: 60, rating: "needsImprovement" },
      ],
    },
  };

  const t = content[language];

  const ratingColors: RatingColors = {
    excellent: "bg-success/20 text-success border-success/50",
    good: "bg-info/20 text-info border-info/50",
    needsImprovement: "bg-warning/20 text-warning border-warning/50",
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return "text-success";
    if (score >= 70) return "text-info";
    return "text-warning";
  };

  const topRatedOutlets = t.outlets.filter((o) => o.rating === "excellent");
  const improvementOutlets = t.outlets.filter((o) => o.rating === "needsImprovement");

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Newspaper className="h-5 w-5 text-primary" />
            <span className="text-sm font-medium text-primary">
              {language === "bn" ? "২০০+ মিডিয়া আউটলেট ট্র্যাক করা হয়েছে" : "200+ Media Outlets Tracked"}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
            <TabsTrigger value="all">{language === "bn" ? "সকল" : "All"}</TabsTrigger>
            <TabsTrigger value="top">
              <Award className="h-4 w-4 mr-1" />
              {t.topRated}
            </TabsTrigger>
            <TabsTrigger value="improvement">
              <AlertTriangle className="h-4 w-4 mr-1" />
              {t.needsImprovement}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {t.outlets.map((outlet) => (
              <MediaOutletCard
                key={outlet.id}
                outlet={outlet}
                language={language}
                t={t}
                ratingColors={ratingColors}
                getScoreColor={getScoreColor}
              />
            ))}
          </TabsContent>

          <TabsContent value="top" className="space-y-4">
            {topRatedOutlets.map((outlet) => (
              <MediaOutletCard
                key={outlet.id}
                outlet={outlet}
                language={language}
                t={t}
                ratingColors={ratingColors}
                getScoreColor={getScoreColor}
              />
            ))}
          </TabsContent>

          <TabsContent value="improvement" className="space-y-4">
            {improvementOutlets.map((outlet) => (
              <MediaOutletCard
                key={outlet.id}
                outlet={outlet}
                language={language}
                t={t}
                ratingColors={ratingColors}
                getScoreColor={getScoreColor}
              />
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

const MediaOutletCard = ({ outlet, language, t, ratingColors, getScoreColor }: MediaOutletCardProps) => {
  const navigate = useNavigate();

  return (
    <Card
      className="border-2 cursor-pointer transition-all duration-300 hover:shadow-lg"
      onClick={() => navigate("/journalism-analyzer")} // ✅ Redirects to JournalismAnalyzer
    >
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Newspaper className="h-5 w-5 text-primary" />
              <CardTitle className="text-xl">{outlet.name}</CardTitle>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{outlet.type}</Badge>
              <Badge className={ratingColors[outlet.rating]}>
                <Star className="h-3 w-3 mr-1" />
                {outlet.rating === "excellent"
                  ? language === "bn"
                    ? "চমৎকার"
                    : "Excellent"
                  : outlet.rating === "good"
                  ? language === "bn"
                    ? "ভালো"
                    : "Good"
                  : t.needsImprovement}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${getScoreColor(outlet.credibility)}`}>{outlet.credibility}</div>
            <div className="text-sm text-muted-foreground">{language === "bn" ? "স্কোর" : "Score"}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{t.credibilityScore}</span>
              <span className={`font-semibold ${getScoreColor(outlet.credibility)}`}>{outlet.credibility}%</span>
            </div>
            <Progress value={outlet.credibility} className="h-2" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{t.factCheckAccuracy}</span>
              <span className={`font-semibold ${getScoreColor(outlet.accuracy)}`}>{outlet.accuracy}%</span>
            </div>
            <Progress value={outlet.accuracy} className="h-2" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{t.ethicalStandards}</span>
              <span className={`font-semibold ${getScoreColor(outlet.ethics)}`}>{outlet.ethics}%</span>
            </div>
            <Progress value={outlet.ethics} className="h-2" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MediaAccountability;
