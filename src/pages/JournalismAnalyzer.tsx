import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Newspaper,
    TrendingUp,
    BarChart3,
    AlertCircle,
    CheckCircle2,
    Target,
    Globe,
    Users,
    Building,
    Coins,
} from "lucide-react";

const JournalismAnalyzer = () => {
    const [language, setLanguage] = useState<"bn" | "en">("bn");
    const [theme, setTheme] = useState<"light" | "dark">("light");
    const [selectedArticle, setSelectedArticle] = useState<number | null>(null);

    const content = {
        bn: {
            title: "সাংবাদিকতা বায়াস বিশ্লেষক",
            subtitle: "AI-চালিত নিউজ বায়াস সনাক্তকরণ এবং বিশ্লেষণ",
            analyzeUrl: "নিউজ URL বিশ্লেষণ করুন",
            urlPlaceholder: "নিউজ আর্টিকেল URL পেস্ট করুন...",
            analyze: "বিশ্লেষণ করুন",
            biasScore: "বায়াস স্কোর",
            govBias: "সরকার বায়াস",
            socialismBias: "সমাজতন্ত্র বায়াস",
            capitalismBias: "পুঁজিবাদ বায়াস",
            politicalBias: "রাজনৈতিক বায়াস",
            emotionalTone: "আবেগময় স্বর",
            factualAccuracy: "তথ্যগত নির্ভুলতা",
            viewReport: "সম্পূর্ণ রিপোর্ট দেখুন",
            recentAnalysis: "সাম্প্রতিক বিশ্লেষণ",
            articles: [
                {
                    id: 1,
                    title: "নতুন অর্থনৈতিক নীতি ঘোষণা",
                    source: "প্রথম আলো",
                    date: "২ ঘন্টা আগে",
                    govBias: 75,
                    socialismBias: 45,
                    capitalismBias: 30,
                    politicalBias: 60,
                    emotional: 55,
                    factual: 85,
                    overall: "moderate",
                },
                {
                    id: 2,
                    title: "শিক্ষা সংস্কার প্রস্তাব",
                    source: "দৈনিক ইত্তেফাক",
                    date: "৫ ঘন্টা আগে",
                    govBias: 85,
                    socialismBias: 70,
                    capitalismBias: 20,
                    politicalBias: 75,
                    emotional: 65,
                    factual: 75,
                    overall: "high",
                },
                {
                    id: 3,
                    title: "প্রযুক্তি খাতে বিনিয়োগ বৃদ্ধি",
                    source: "বিডিনিউজ২৪",
                    date: "১ দিন আগে",
                    govBias: 25,
                    socialismBias: 20,
                    capitalismBias: 80,
                    politicalBias: 30,
                    emotional: 35,
                    factual: 92,
                    overall: "low",
                },
            ],
        },
        en: {
            title: "Journalism Bias Analyzer",
            subtitle: "AI-powered news bias detection and analysis",
            analyzeUrl: "Analyze News URL",
            urlPlaceholder: "Paste news article URL...",
            analyze: "Analyze",
            biasScore: "Bias Score",
            govBias: "Government Bias",
            socialismBias: "Socialism Bias",
            capitalismBias: "Capitalism Bias",
            politicalBias: "Political Bias",
            emotionalTone: "Emotional Tone",
            factualAccuracy: "Factual Accuracy",
            viewReport: "View Full Report",
            recentAnalysis: "Recent Analysis",
            articles: [
                {
                    id: 1,
                    title: "New Economic Policy Announced",
                    source: "Prothom Alo",
                    date: "2 hours ago",
                    govBias: 75,
                    socialismBias: 45,
                    capitalismBias: 30,
                    politicalBias: 60,
                    emotional: 55,
                    factual: 85,
                    overall: "moderate",
                },
                {
                    id: 2,
                    title: "Education Reform Proposal",
                    source: "Daily Ittefaq",
                    date: "5 hours ago",
                    govBias: 85,
                    socialismBias: 70,
                    capitalismBias: 20,
                    politicalBias: 75,
                    emotional: 65,
                    factual: 75,
                    overall: "high",
                },
                {
                    id: 3,
                    title: "Tech Sector Investment Growth",
                    source: "BDNews24",
                    date: "1 day ago",
                    govBias: 25,
                    socialismBias: 20,
                    capitalismBias: 80,
                    politicalBias: 30,
                    emotional: 35,
                    factual: 92,
                    overall: "low",
                },
            ],
        },
    };

    const t = content[language];

    const biasColors = {
        low: "text-success",
        moderate: "text-warning",
        high: "text-alert",
    };

    const getBiasLevel = (score: number) => {
        if (score < 40) return "low";
        if (score < 70) return "moderate";
        return "high";
    };

    return (
        <div className="min-h-screen bg-background transition-colors duration-300">
            <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
            <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "light" ? "dark" : "light")} />
            <Navigation language={language} />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-info to-primary py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-6">
                        <Newspaper className="h-5 w-5 text-primary-foreground" />
                        <span className="text-sm font-medium text-primary-foreground">
                            {language === "bn" ? "৫,০০০+ নিবন্ধ বিশ্লেষিত" : "5,000+ Articles Analyzed"}
                        </span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">
                        {t.title}
                    </h1>
                    <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>
            </section>

            {/* Analyzer Tool */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Card className="border-2 mb-8">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Target className="h-6 w-6 text-primary" />
                                {t.analyzeUrl}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2">
                                <Input
                                    placeholder={t.urlPlaceholder}
                                    className="flex-1"
                                />
                                <Button className="bg-primary hover:bg-primary/90">
                                    <BarChart3 className="h-4 w-4 mr-2" />
                                    {t.analyze}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Analysis */}
                    <h2 className="text-2xl font-bold mb-6">{t.recentAnalysis}</h2>
                    <div className="space-y-4">
                        {t.articles.map((article: any) => (
                            <Card
                                key={article.id}
                                className={`border-2 cursor-pointer transition-all hover:shadow-lg ${selectedArticle === article.id ? "ring-2 ring-primary" : ""
                                    }`}
                                onClick={() => setSelectedArticle(selectedArticle === article.id ? null : article.id)}
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <CardTitle className="text-xl mb-2">{article.title}</CardTitle>
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline">
                                                    <Newspaper className="h-3 w-3 mr-1" />
                                                    {article.source}
                                                </Badge>
                                                <Badge className={`${article.overall === "low" ? "bg-success/20 text-success" :
                                                        article.overall === "moderate" ? "bg-warning/20 text-warning" :
                                                            "bg-alert/20 text-alert"
                                                    }`}>
                                                    {language === "bn" ? "বায়াস:" : "Bias:"} {article.overall}
                                                </Badge>
                                                <span className="text-sm text-muted-foreground">{article.date}</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className={`text-3xl font-bold ${biasColors[article.overall as keyof typeof biasColors]}`}>
                                                {Math.round((article.govBias + article.politicalBias) / 2)}
                                            </div>
                                            <div className="text-sm text-muted-foreground">
                                                {t.biasScore}
                                            </div>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {/* Government Bias */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Building className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{t.govBias}</span>
                                            </div>
                                            <Progress value={article.govBias} className="h-2" />
                                            <p className={`text-sm font-semibold ${biasColors[getBiasLevel(article.govBias)]}`}>
                                                {article.govBias}%
                                            </p>
                                        </div>

                                        {/* Socialism Bias */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Users className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{t.socialismBias}</span>
                                            </div>
                                            <Progress value={article.socialismBias} className="h-2" />
                                            <p className={`text-sm font-semibold ${biasColors[getBiasLevel(article.socialismBias)]}`}>
                                                {article.socialismBias}%
                                            </p>
                                        </div>

                                        {/* Capitalism Bias */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Coins className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{t.capitalismBias}</span>
                                            </div>
                                            <Progress value={article.capitalismBias} className="h-2" />
                                            <p className={`text-sm font-semibold ${biasColors[getBiasLevel(article.capitalismBias)]}`}>
                                                {article.capitalismBias}%
                                            </p>
                                        </div>

                                        {/* Political Bias */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Globe className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{t.politicalBias}</span>
                                            </div>
                                            <Progress value={article.politicalBias} className="h-2" />
                                            <p className={`text-sm font-semibold ${biasColors[getBiasLevel(article.politicalBias)]}`}>
                                                {article.politicalBias}%
                                            </p>
                                        </div>

                                        {/* Emotional Tone */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <AlertCircle className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{t.emotionalTone}</span>
                                            </div>
                                            <Progress value={article.emotional} className="h-2" />
                                            <p className={`text-sm font-semibold ${biasColors[getBiasLevel(article.emotional)]}`}>
                                                {article.emotional}%
                                            </p>
                                        </div>

                                        {/* Factual Accuracy */}
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{t.factualAccuracy}</span>
                                            </div>
                                            <Progress value={article.factual} className="h-2" />
                                            <p className="text-sm font-semibold text-success">
                                                {article.factual}%
                                            </p>
                                        </div>
                                    </div>

                                    {selectedArticle === article.id && (
                                        <div className="mt-6 pt-6 border-t animate-in fade-in slide-in-from-top-2">
                                            <Button variant="outline" className="w-full">
                                                <TrendingUp className="h-4 w-4 mr-2" />
                                                {t.viewReport}
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <Footer language={language} />
        </div>
    );
};

export default JournalismAnalyzer;
