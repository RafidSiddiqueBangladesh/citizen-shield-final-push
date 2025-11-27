import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface DistrictRankingProps {
  language: "bn" | "en";
}

const DistrictRanking = ({ language }: DistrictRankingProps) => {
  const navigate = useNavigate();

  const content = {
    bn: {
      title: "জেলা সততা র‍্যাঙ্কিং",
      subtitle: "মাসিক স্বচ্ছতা স্কোর - সকল ৬৪ জেলা",
      viewAll: "সম্পূর্ণ র‍্যাঙ্কিং দেখুন",
      rank: "র‍্যাঙ্ক",
      score: "স্কোর",
      trend: "প্রবণতা",
      districts: [
        {
          rank: 1,
          name: "সিলেট",
          score: 87.5,
          trend: "up",
          change: "+3",
          indicators: {
            budget: 92,
            completion: 88,
            complaints: 85,
            contractor: 86,
            corruption: 90,
          },
        },
        {
          rank: 2,
          name: "চট্টগ্রাম",
          score: 84.2,
          trend: "up",
          change: "+1",
          indicators: {
            budget: 88,
            completion: 85,
            complaints: 82,
            contractor: 84,
            corruption: 86,
          },
        },
        {
          rank: 3,
          name: "রাজশাহী",
          score: 81.8,
          trend: "same",
          change: "0",
          indicators: {
            budget: 85,
            completion: 82,
            complaints: 80,
            contractor: 81,
            corruption: 84,
          },
        },
        {
          rank: 62,
          name: "কুড়িগ্রাম",
          score: 54.3,
          trend: "down",
          change: "-5",
          indicators: {
            budget: 58,
            completion: 52,
            complaints: 51,
            contractor: 54,
            corruption: 56,
          },
        },
      ],
    },
    en: {
      title: "District Integrity Ranking",
      subtitle: "Monthly transparency scores - All 64 districts",
      viewAll: "View Full Rankings",
      rank: "Rank",
      score: "Score",
      trend: "Trend",
      districts: [
        {
          rank: 1,
          name: "Sylhet",
          score: 87.5,
          trend: "up",
          change: "+3",
          indicators: {
            budget: 92,
            completion: 88,
            complaints: 85,
            contractor: 86,
            corruption: 90,
          },
        },
        {
          rank: 2,
          name: "Chattogram",
          score: 84.2,
          trend: "up",
          change: "+1",
          indicators: {
            budget: 88,
            completion: 85,
            complaints: 82,
            contractor: 84,
            corruption: 86,
          },
        },
        {
          rank: 3,
          name: "Rajshahi",
          score: 81.8,
          trend: "same",
          change: "0",
          indicators: {
            budget: 85,
            completion: 82,
            complaints: 80,
            contractor: 81,
            corruption: 84,
          },
        },
        {
          rank: 62,
          name: "Kurigram",
          score: 54.3,
          trend: "down",
          change: "-5",
          indicators: {
            budget: 58,
            completion: 52,
            complaints: 51,
            contractor: 54,
            corruption: 56,
          },
        },
      ],
    },
  };

  const t = content[language];

  const trendConfig = {
    up: { icon: TrendingUp, color: "text-success" },
    down: { icon: TrendingDown, color: "text-alert" },
    same: { icon: Minus, color: "text-muted-foreground" },
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            {t.title}
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {t.districts.map((district) => {
            const trend = trendConfig[district.trend as keyof typeof trendConfig];
            const TrendIcon = trend.icon;
            const rankColor =
              district.rank <= 3 ? "bg-success text-success-foreground" :
                district.rank >= 60 ? "bg-alert text-alert-foreground" :
                  "bg-secondary text-secondary-foreground";

            return (
              <Card
                key={district.rank}
                className="border-2 hover:shadow-lg transition-all cursor-pointer hover:scale-[1.01]"
                onClick={() => navigate(`/district/${district.rank}`)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Badge className={`text-lg px-4 py-2 ${rankColor}`}>
                        #{district.rank}
                      </Badge>
                      <CardTitle className="text-2xl">{district.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-3xl font-bold text-foreground">
                          {district.score}
                        </div>
                        <div className="text-sm text-muted-foreground">{t.score}</div>
                      </div>
                      <div className={`flex items-center gap-1 ${trend.color}`}>
                        <TrendIcon className="h-5 w-5" />
                        <span className="font-semibold">{district.change}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-5 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-foreground">{district.indicators.budget}</div>
                      <div className="text-xs text-muted-foreground">{language === "bn" ? "বাজেট" : "Budget"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{district.indicators.completion}</div>
                      <div className="text-xs text-muted-foreground">{language === "bn" ? "সমাপ্তি" : "Completion"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{district.indicators.complaints}</div>
                      <div className="text-xs text-muted-foreground">{language === "bn" ? "অভিযোগ" : "Complaints"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{district.indicators.contractor}</div>
                      <div className="text-xs text-muted-foreground">{language === "bn" ? "ঠিকাদার" : "Contractor"}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{district.indicators.corruption}</div>
                      <div className="text-xs text-muted-foreground">{language === "bn" ? "দুর্নীতি" : "Corruption"}</div>
                    </div>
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

export default DistrictRanking;
