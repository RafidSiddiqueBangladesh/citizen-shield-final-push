import {
    Shield,
    CheckCircle,
    GraduationCap,
    Phone,
    AlertTriangle,
    Globe,
    Radio,
    Database,
    Newspaper,
    Scale
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface EnhancedFeaturesSectionProps {
    language: "bn" | "en";
}

const EnhancedFeaturesSection = ({ language }: EnhancedFeaturesSectionProps) => {
    const navigate = useNavigate();

    const content = {
        bn: {
            title: "আমাদের সেবাসমূহ",
            subtitle: "স্বচ্ছতা এবং জবাবদিহিতার জন্য সমন্বিত সমাধান",
            viewDetails: "বিস্তারিত দেখুন",
            active: "সক্রিয়",
            features: [
                {
                    icon: CheckCircle,
                    title: "সত্য যাচাই ও তথ্য যাচাইকরণ",
                    description: "AI-চালিত এবং মানব-যাচাইকৃত ফ্যাক্ট-চেকিং দুর্নীতি এবং নির্বাচনী দাবির জন্য",
                    color: "info",
                    stats: "১,২৫০+ যাচাইকৃত দাবি",
                    link: "/fact-check",
                },
                {
                    icon: GraduationCap,
                    title: "স্থানীয় ভাষায় ডিজিটাল সাক্ষরতা",
                    description: "ভোটার শিক্ষা, অধিকার সচেতনতা এবং মিথ্যা তথ্য শনাক্তকরণ প্রশিক্ষণ",
                    color: "warning",
                    stats: "৫০,০০০+ শিক্ষার্থী",
                      link: "/digital-literacy",
                },
                {
                    icon: Shield,
                    title: "ভোটার সাক্ষরতা ও নির্বাচন তথ্য স্বচ্ছতা",
                    description: "নির্বাচন প্রক্রিয়া, ভোটার অধিকার এবং প্রার্থী তথ্য সম্পর্কে সম্পূর্ণ তথ্য",
                    color: "primary",
                    stats: "৬৪টি জেলায় কভারেজ",
                    link: "/voter-information",
                },
                {
                    icon: Phone,
                    title: "নিরাপদ যোগাযোগ ও দ্রুত প্রতিক্রিয়া সরঞ্জাম",
                    description: "টোল-ফ্রী হেল্পলাইন ১৬৯৯৯ - বাটন ফোনের জন্য IVR সিস্টেম",
                    color: "success",
                    stats: "২৪/৭ উপলব্ধ",
                    link: "/helplines",
                },
                {
                    icon: AlertTriangle,
                    title: "ডিজিটাল স্ক্যাম ও সাইবার অপরাধ মোকাবেলা",
                    description: "সাইবার হুমকি সনাক্তকরণ, রিপোর্টিং এবং প্রতিরোধ ব্যবস্থা",
                    color: "alert",
                    stats: "৩,৫০০+ রিপোর্ট প্রক্রিয়াকৃত",
                    link: "/cyber-crime",
                },
                {
                    icon: Globe,
                    title: "তথ্য প্রবেশাধিকারের জন্য স্থানীয়করণ প্ল্যাটফর্ম",
                    description: "বাংলা এবং ইংরেজিতে সম্পূর্ণ প্ল্যাটফর্ম - সকলের জন্য অ্যাক্সেসযোগ্য",
                    color: "secondary",
                    stats: "২টি ভাষা সমর্থিত",
                    link: "/localized-access",
                },
                {
                    icon: Radio,
                    title: "মিথ্যা তথ্য প্রাথমিক সতর্কতা ও পর্যবেক্ষণ",
                    description: "রিয়েল-টাইম মিথ্যা তথ্য ট্র্যাকিং এবং সতর্কতা সিস্টেম",
                    color: "info",
                    stats: "৯৫% সনাক্তকরণ হার",
                    link: "/disinformation",
                },
                {
                    icon: Database,
                    title: "ডেটা স্বচ্ছতা ও নির্বাচনী ডেটা প্রবেশাধিকার",
                    description: "নির্বাচন ফলাফল, ভোটার পরিসংখ্যান এবং ঐতিহাসিক ডেটা অ্যাক্সেস",
                    color: "primary",
                    stats: "১০+ বছরের ডেটা",
                    link: "/election-data",
                },
                {
                    icon: Newspaper,
                    title: "মিডিয়া জবাবদিহিতা ও নৈতিক প্রতিবেদন",
                    description: "সাংবাদিকতার মান পর্যবেক্ষণ এবং মিডিয়া বিশ্বাসযোগ্যতা ট্র্যাকিং",
                    color: "warning",
                    stats: "২০০+ মিডিয়া আউটলেট ট্র্যাক করা হয়েছে",
                    link: "/journalism-analyzer",
                },
                {
                    icon: Scale,
                    title: "ডিজিটাল অধিকার ও আইনি সহায়তা নেটওয়ার্ক",
                    description: "বিনামূল্যে আইনি পরামর্শ এবং ডিজিটাল অধিকার সুরক্ষা",
                    color: "success",
                    stats: "১,০০০+ মামলা সমাধান",
                    link: "/legal-support",
                },
            ],
        },
        en: {
            title: "Our Services",
            subtitle: "Integrated solutions for transparency and accountability",
            viewDetails: "View Details",
            active: "Active",
            features: [
                {
                    icon: CheckCircle,
                    title: "Fact-Checking and Verification",
                    description: "AI-powered and human-verified fact-checking for corruption and election claims",
                    color: "info",
                    stats: "1,250+ verified claims",
                    link: "/fact-check",
                },
                {
                    icon: GraduationCap,
                    title: "Local Language Digital Literacy for Voters",
                    description: "Voter education, rights awareness, and misinformation identification training",
                    color: "warning",
                    stats: "50,000+ learners",
                    link: "/digital-literacy",
                },
                {
                    icon: Shield,
                    title: "Voting Literacy and Election Information Transparency",
                    description: "Complete information on election processes, voter rights, and candidate information",
                    color: "primary",
                    stats: "Coverage in 64 districts",
                    link: "/voter-information",
                },
                {
                    icon: Phone,
                    title: "Secure Communication and Rapid Response Tools",
                    description: "Toll-free helpline 16999 - IVR system for button phones",
                    color: "success",
                    stats: "24/7 available",
                    link: "/helplines",
                },
                {
                    icon: AlertTriangle,
                    title: "Addressing Digital Scams and Cybercrimes",
                    description: "Cyber threat detection, reporting, and prevention measures",
                    color: "alert",
                    stats: "3,500+ reports processed",
                    link: "/cyber-crime",
                },
                {
                    icon: Globe,
                    title: "Localization Platform for Information Access",
                    description: "Complete platform in Bengali and English - accessible to all",
                    color: "secondary",
                    stats: "2 languages supported",
                    link: "/localized-access",
                },
                {
                    icon: Radio,
                    title: "Disinformation Early Warning and Monitoring",
                    description: "Real-time disinformation tracking and alert system",
                    color: "info",
                    stats: "95% detection rate",
                    link: "/disinformation",
                },
                {
                    icon: Database,
                    title: "Data Transparency and Access to Election Data",
                    description: "Access to election results, voter statistics, and historical data",
                    color: "primary",
                    stats: "10+ years of data",
                    link: "/election-data",
                },
                {
                    icon: Newspaper,
                    title: "Media Accountability and Ethical Reporting",
                    description: "Monitoring journalism standards and tracking media credibility",
                    color: "warning",
                    stats: "200+ media outlets tracked",
                    link: "/journalism-analyzer",
                },
                {
                    icon: Scale,
                    title: "Digital Rights and Legal Support Network",
                    description: "Free legal consultation and digital rights protection",
                    color: "success",
                    stats: "1,000+ cases resolved",
                    link: "/legal-support",
                },
            ],
        },
    };

    const t = content[language];

    const colorClasses = {
        primary: "text-primary bg-primary/10 border-primary/20",
        info: "text-info bg-info/10 border-info/20",
        warning: "text-warning bg-warning/10 border-warning/20",
        success: "text-success bg-success/10 border-success/20",
        secondary: "text-secondary bg-secondary/10 border-secondary/20",
        alert: "text-alert bg-alert/10 border-alert/20",
    };

    const badgeColors = {
        primary: "bg-primary/20 text-primary hover:bg-primary/30",
        info: "bg-info/20 text-info hover:bg-info/30",
        warning: "bg-warning/20 text-warning hover:bg-warning/30",
        success: "bg-success/20 text-success hover:bg-success/30",
        secondary: "bg-secondary/20 text-secondary hover:bg-secondary/30",
        alert: "bg-alert/20 text-alert hover:bg-alert/30",
    };

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center space-y-4 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
                        {t.title}
                    </h2>
                    <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                        {t.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {t.features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <Card
                                key={index}
                                className="border-2 hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer group"
                                onClick={() => navigate(feature.link)}
                            >
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-lg ${colorClasses[feature.color as keyof typeof colorClasses]} flex items-center justify-center transition-transform group-hover:scale-110`}>
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <Badge className={badgeColors[feature.color as keyof typeof badgeColors]}>
                                            {t.active}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                        {feature.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <CardDescription className="text-base leading-relaxed">
                                        {feature.description}
                                    </CardDescription>
                                    <div className="flex items-center justify-between pt-4 border-t">
                                        <span className="text-sm font-semibold text-muted-foreground">
                                            {feature.stats}
                                        </span>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            className="group-hover:bg-primary/10"
                                        >
                                            {t.viewDetails} →
                                        </Button>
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

export default EnhancedFeaturesSection;
