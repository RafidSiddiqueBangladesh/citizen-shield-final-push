import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
    TrendingUp,
    TrendingDown,
    AlertCircle,
    CheckCircle2,
    Clock,
    Eye
} from "lucide-react";

interface DisinformationMonitorProps {
    language: "bn" | "en";
}

const DisinformationMonitor = ({ language }: DisinformationMonitorProps) => {
    const [selectedThreat, setSelectedThreat] = useState<number | null>(null);
    const navigate = useNavigate();

    const content = {
        bn: {
            title: "মিথ্যা তথ্য প্রাথমিক সতর্কতা সিস্টেম",
            subtitle: "রিয়েল-টাইম মিথ্যা তথ্য ট্র্যাকিং এবং সতর্কতা",
            threatLevel: "হুমকির স্তর",
            status: "স্থিতি",
            detectionRate: "সনাক্তকরণ হার",
            activeMonitoring: "সক্রিয় পর্যবেক্ষণ",
            viewDetails: "বিস্তারিত দেখুন",
            high: "উচ্চ",
            medium: "মধ্যম",
            low: "নিম্ন",
            verified: "যাচাইকৃত",
            investigating: "তদন্তাধীন",
            threats: [
                {
                    id: 1,
                    title: "নির্বাচন সংক্রান্ত মিথ্যা দাবি",
                    description: "ভোট কারচুপি সম্পর্কে ভিত্তিহীন দাবি সোশ্যাল মিডিয়ায় ছড়িয়ে পড়ছে",
                    severity: "high",
                    status: "investigating",
                    reach: "৫০,০০০+",
                    detectedAt: "২ ঘন্টা আগে",
                },
                {
                    id: 2,
                    title: "সরকারি প্রকল্প সম্পর্কে বিভ্রান্তিকর তথ্য",
                    description: "উন্নয়ন প্রকল্পের বাজেট সম্পর্কে ভুল তথ্য",
                    severity: "medium",
                    status: "verified",
                    reach: "২৫,০০০+",
                    detectedAt: "৫ ঘন্টা আগে",
                },
                {
                    id: 3,
                    title: "স্বাস্থ্য বিষয়ক মিথ্যা তথ্য",
                    description: "চিকিৎসা সংক্রান্ত ভুল পরামর্শ ছড়ানো হচ্ছে",
                    severity: "low",
                    status: "verified",
                    reach: "১০,০০০+",
                    detectedAt: "১২ ঘন্টা আগে",
                },
            ],
        },
        en: {
            title: "Disinformation Early Warning System",
            subtitle: "Real-time disinformation tracking and alerts",
            threatLevel: "Threat Level",
            status: "Status",
            detectionRate: "Detection Rate",
            activeMonitoring: "Active Monitoring",
            viewDetails: "View Details",
            high: "High",
            medium: "Medium",
            low: "Low",
            verified: "Verified",
            investigating: "Investigating",
            threats: [
                {
                    id: 1,
                    title: "Election-Related False Claims",
                    description: "Baseless claims about vote rigging spreading on social media",
                    severity: "high",
                    status: "investigating",
                    reach: "50,000+",
                    detectedAt: "2 hours ago",
                },
                {
                    id: 2,
                    title: "Misleading Information About Government Projects",
                    description: "Incorrect information about development project budgets",
                    severity: "medium",
                    status: "verified",
                    reach: "25,000+",
                    detectedAt: "5 hours ago",
                },
                {
                    id: 3,
                    title: "Health-Related Misinformation",
                    description: "False medical advice being circulated",
                    severity: "low",
                    status: "verified",
                    reach: "10,000+",
                    detectedAt: "12 hours ago",
                },
            ],
        },
    };

    const t = content[language];

    const severityColors = {
        high: "bg-alert/20 text-alert border-alert/50",
        medium: "bg-warning/20 text-warning border-warning/50",
        low: "bg-success/20 text-success border-success/50",
    };

    const statusIcons = {
        verified: CheckCircle2,
        investigating: AlertCircle,
    };

    return (
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
            <div className="max-w-7xl mx-auto">
                <div className="text-center space-y-4 mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                        {t.title}
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card className="border-2">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {t.threatLevel}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <TrendingDown className="h-5 w-5 text-success" />
                                <span className="text-2xl font-bold text-foreground">
                                    {language === "bn" ? "মধ্যম" : "Medium"}
                                </span>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-2">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {t.detectionRate}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold text-foreground">95%</span>
                                    <TrendingUp className="h-5 w-5 text-success" />
                                </div>
                                <Progress value={95} className="h-2" />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-2">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-muted-foreground">
                                {t.activeMonitoring}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-2">
                                <Eye className="h-5 w-5 text-info" />
                                <span className="text-2xl font-bold text-foreground">
                                    {language === "bn" ? "২৪/৭" : "24/7"}
                                </span>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Threat List */}
                <div className="space-y-4">
                    {t.threats.map((threat) => {
                        const StatusIcon = statusIcons[threat.status as keyof typeof statusIcons];
                        const isSelected = selectedThreat === threat.id;

                        return (
                            <Card
                                key={threat.id}
                                className={`border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${isSelected ? "ring-2 ring-primary" : ""
                                    }`}
                                onClick={() => setSelectedThreat(isSelected ? null : threat.id)}
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Badge className={severityColors[threat.severity as keyof typeof severityColors]}>
                                                    {t[threat.severity as keyof typeof t] as string}
                                                </Badge>
                                                <Badge variant="outline" className="gap-1">
                                                    <StatusIcon className="h-3 w-3" />
                                                    {t[threat.status as keyof typeof t] as string}
                                                </Badge>
                                            </div>
                                            <CardTitle className="text-xl">{threat.title}</CardTitle>
                                        </div>
                                        <Button variant="ghost" size="sm" onClick={() => navigate("/disinformation")}>
                                            {t.viewDetails}
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base mb-4">
                                        {threat.description}
                                    </CardDescription>
                                    {isSelected && (
                                        <div className="grid grid-cols-2 gap-4 pt-4 border-t animate-in fade-in slide-in-from-top-2">
                                            <div className="flex items-center gap-2 text-sm">
                                                <Eye className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-muted-foreground">
                                                    {language === "bn" ? "পৌঁছানো:" : "Reach:"} {threat.reach}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <Clock className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-muted-foreground">
                                                    {language === "bn" ? "সনাক্ত:" : "Detected:"} {threat.detectedAt}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default DisinformationMonitor;
