import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import ThemeToggle from "@/components/ThemeToggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Scale,
    FileText,
    Shield,
    Phone,
    MapPin,
    Upload,
    MessageSquare,
    Clock,
    CheckCircle2,
    AlertCircle,
    User,
    Briefcase,
} from "lucide-react";

const LegalSupport = () => {
    const [language, setLanguage] = useState<"bn" | "en">("bn");
    const [theme, setTheme] = useState<"light" | "dark">("light");
    const [selectedCase, setSelectedCase] = useState<number | null>(null);
    const [chatOpen, setChatOpen] = useState(false);

    const content = {
        bn: {
            title: "ডিজিটাল অধিকার ও আইনি সহায়তা নেটওয়ার্ক",
            subtitle: "বিনামূল্যে আইনি পরামর্শ এবং ডিজিটাল অধিকার সুরক্ষা",
            aiExplainer: "AI অধিকার ব্যাখ্যাকারী",
            threatReporting: "হুমকি রিপোর্টিং",
            caseTracking: "মামলা ট্র্যাকিং",
            evidencePreservation: "ডিজিটাল প্রমাণ সংরক্ষণ",
            lawyerMatch: "আইনজীবী খুঁজুন",
            emergencyHotline: "জরুরি হটলাইন",
            askQuestion: "আপনার প্রশ্ন জিজ্ঞাসা করুন",
            questionPlaceholder: "আপনার আইনি প্রশ্ন এখানে লিখুন...",
            getAnswer: "উত্তর পান",
            reportThreat: "হুমকি রিপোর্ট করুন",
            uploadEvidence: "প্রমাণ আপলোড করুন",
            findLawyer: "আইনজীবী খুঁজুন",
            selectDistrict: "আপনার জেলা নির্বাচন করুন",
            callNow: "এখনই কল করুন",
            activeCases: "সক্রিয় মামলা",
            resolvedCases: "সমাধানকৃত মামলা",
            viewDetails: "বিস্তারিত দেখুন",
            status: "স্থিতি",
            lawyers: [
                {
                    id: 1,
                    name: "অ্যাডভোকেট রহিম উদ্দিন",
                    district: "ঢাকা",
                    specialization: "সাইবার আইন",
                    experience: "১৫ বছর",
                    cases: 120,
                    rating: 4.8,
                },
                {
                    id: 2,
                    name: "অ্যাডভোকেট ফাতিমা খান",
                    district: "চট্টগ্রাম",
                    specialization: "ডিজিটাল অধিকার",
                    experience: "১০ বছর",
                    cases: 95,
                    rating: 4.9,
                },
                {
                    id: 3,
                    name: "অ্যাডভোকেট করিম আহমেদ",
                    district: "সিলেট",
                    specialization: "মানবাধিকার",
                    experience: "১২ বছর",
                    cases: 110,
                    rating: 4.7,
                },
            ],
            cases: [
                {
                    id: 1,
                    title: "সাইবার হয়রানি মামলা",
                    status: "investigating",
                    district: "ঢাকা",
                    filed: "২ দিন আগে",
                    progress: 35,
                },
                {
                    id: 2,
                    title: "ডিজিটাল গোপনীয়তা লঙ্ঘন",
                    status: "active",
                    district: "চট্টগ্রাম",
                    filed: "১ সপ্তাহ আগে",
                    progress: 65,
                },
                {
                    id: 3,
                    title: "অনলাইন জালিয়াতি",
                    status: "resolved",
                    district: "রাজশাহী",
                    filed: "১ মাস আগে",
                    progress: 100,
                },
            ],
        },
        en: {
            title: "Digital Rights and Legal Support Network",
            subtitle: "Free legal consultation and digital rights protection",
            aiExplainer: "AI Rights Explainer",
            threatReporting: "Threat Reporting",
            caseTracking: "Case Tracking",
            evidencePreservation: "Digital Evidence Preservation",
            lawyerMatch: "Find a Lawyer",
            emergencyHotline: "Emergency Hotline",
            askQuestion: "Ask Your Question",
            questionPlaceholder: "Type your legal question here...",
            getAnswer: "Get Answer",
            reportThreat: "Report Threat",
            uploadEvidence: "Upload Evidence",
            findLawyer: "Find Lawyer",
            selectDistrict: "Select Your District",
            callNow: "Call Now",
            activeCases: "Active Cases",
            resolvedCases: "Resolved Cases",
            viewDetails: "View Details",
            status: "Status",
            lawyers: [
                {
                    id: 1,
                    name: "Advocate Rahim Uddin",
                    district: "Dhaka",
                    specialization: "Cyber Law",
                    experience: "15 years",
                    cases: 120,
                    rating: 4.8,
                },
                {
                    id: 2,
                    name: "Advocate Fatima Khan",
                    district: "Chattogram",
                    specialization: "Digital Rights",
                    experience: "10 years",
                    cases: 95,
                    rating: 4.9,
                },
                {
                    id: 3,
                    name: "Advocate Karim Ahmed",
                    district: "Sylhet",
                    specialization: "Human Rights",
                    experience: "12 years",
                    cases: 110,
                    rating: 4.7,
                },
            ],
            cases: [
                {
                    id: 1,
                    title: "Cyber Harassment Case",
                    status: "investigating",
                    district: "Dhaka",
                    filed: "2 days ago",
                    progress: 35,
                },
                {
                    id: 2,
                    title: "Digital Privacy Violation",
                    status: "active",
                    district: "Chattogram",
                    filed: "1 week ago",
                    progress: 65,
                },
                {
                    id: 3,
                    title: "Online Fraud",
                    status: "resolved",
                    district: "Rajshahi",
                    filed: "1 month ago",
                    progress: 100,
                },
            ],
        },
    };

    const t = content[language];

    const statusColors = {
        investigating: "bg-warning/20 text-warning border-warning/50",
        active: "bg-info/20 text-info border-info/50",
        resolved: "bg-success/20 text-success border-success/50",
    };

    return (
        <div className="min-h-screen bg-background transition-colors duration-300">
            <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
            <ThemeToggle theme={theme} onToggle={() => setTheme(theme === "light" ? "dark" : "light")} />
            <Navigation language={language} />

            {/* Hero Section */}
            <section className="bg-gradient-to-br from-primary to-secondary py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-6">
                        <Scale className="h-5 w-5 text-primary-foreground" />
                        <span className="text-sm font-medium text-primary-foreground">
                            {language === "bn" ? "১,০০০+ মামলা সমাধান" : "1,000+ Cases Resolved"}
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

            {/* Main Content */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Tabs defaultValue="explainer" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
                            <TabsTrigger value="explainer">
                                <MessageSquare className="h-4 w-4 mr-2" />
                                {t.aiExplainer}
                            </TabsTrigger>
                            <TabsTrigger value="reporting">
                                <AlertCircle className="h-4 w-4 mr-2" />
                                {t.threatReporting}
                            </TabsTrigger>
                            <TabsTrigger value="tracking">
                                <Clock className="h-4 w-4 mr-2" />
                                {t.caseTracking}
                            </TabsTrigger>
                            <TabsTrigger value="evidence">
                                <Upload className="h-4 w-4 mr-2" />
                                {t.evidencePreservation}
                            </TabsTrigger>
                            <TabsTrigger value="lawyers">
                                <Briefcase className="h-4 w-4 mr-2" />
                                {t.lawyerMatch}
                            </TabsTrigger>
                            <TabsTrigger value="hotline">
                                <Phone className="h-4 w-4 mr-2" />
                                {t.emergencyHotline}
                            </TabsTrigger>
                        </TabsList>

                        {/* AI Rights Explainer */}
                        <TabsContent value="explainer">
                            <Card className="border-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <MessageSquare className="h-6 w-6 text-primary" />
                                        {t.aiExplainer}
                                    </CardTitle>
                                    <CardDescription>
                                        {language === "bn"
                                            ? "সহজ বাংলায় আপনার ডিজিটাল অধিকার সম্পর্কে জানুন"
                                            : "Learn about your digital rights in simple language"}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <Textarea
                                        placeholder={t.questionPlaceholder}
                                        className="min-h-[120px]"
                                    />
                                    <Button className="w-full">
                                        <MessageSquare className="h-4 w-4 mr-2" />
                                        {t.getAnswer}
                                    </Button>

                                    {/* Sample Q&A */}
                                    <div className="mt-6 space-y-4">
                                        <Card className="bg-muted/50">
                                            <CardContent className="pt-6">
                                                <p className="font-semibold mb-2">
                                                    {language === "bn"
                                                        ? "প্রশ্ন: সাইবার হয়রানির বিরুদ্ধে আমার কী অধিকার আছে?"
                                                        : "Q: What are my rights against cyber harassment?"}
                                                </p>
                                                <p className="text-muted-foreground">
                                                    {language === "bn"
                                                        ? "উত্তর: বাংলাদেশে ডিজিটাল নিরাপত্তা আইন ২০১৮ অনুযায়ী, সাইবার হয়রানি একটি শাস্তিযোগ্য অপরাধ। আপনি পুলিশে অভিযোগ দায়ের করতে পারেন এবং আইনি সহায়তা পেতে পারেন।"
                                                        : "Answer: Under the Digital Security Act 2018 in Bangladesh, cyber harassment is a punishable offense. You can file a complaint with the police and seek legal assistance."}
                                                </p>
                                            </CardContent>
                                        </Card>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Threat Reporting */}
                        <TabsContent value="reporting">
                            <Card className="border-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <AlertCircle className="h-6 w-6 text-alert" />
                                        {t.threatReporting}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">
                                            {language === "bn" ? "হুমকির ধরন" : "Threat Type"}
                                        </label>
                                        <Input placeholder={language === "bn" ? "যেমন: সাইবার হয়রানি" : "e.g., Cyber harassment"} />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">
                                            {language === "bn" ? "বিস্তারিত বর্ণনা" : "Detailed Description"}
                                        </label>
                                        <Textarea className="min-h-[120px]" />
                                    </div>
                                    <Button className="w-full bg-alert hover:bg-alert/90">
                                        <Shield className="h-4 w-4 mr-2" />
                                        {t.reportThreat}
                                    </Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Case Tracking */}
                        <TabsContent value="tracking">
                            <div className="space-y-4">
                                {t.cases.map((caseItem: any) => (
                                    <Card key={caseItem.id} className="border-2 hover:shadow-lg transition-all">
                                        <CardHeader>
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <CardTitle className="text-xl">{caseItem.title}</CardTitle>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <Badge className={statusColors[caseItem.status as keyof typeof statusColors]}>
                                                            {caseItem.status}
                                                        </Badge>
                                                        <Badge variant="outline">
                                                            <MapPin className="h-3 w-3 mr-1" />
                                                            {caseItem.district}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <Button variant="outline" size="sm">
                                                    {t.viewDetails}
                                                </Button>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="space-y-2">
                                                <div className="flex items-center justify-between text-sm">
                                                    <span className="text-muted-foreground">
                                                        {language === "bn" ? "অগ্রগতি:" : "Progress:"}
                                                    </span>
                                                    <span className="font-semibold">{caseItem.progress}%</span>
                                                </div>
                                                <Progress value={caseItem.progress} className="h-2" />
                                                <p className="text-sm text-muted-foreground">
                                                    {language === "bn" ? "দায়ের:" : "Filed:"} {caseItem.filed}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </TabsContent>

                        {/* Evidence Preservation */}
                        <TabsContent value="evidence">
                            <Card className="border-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Upload className="h-6 w-6 text-info" />
                                        {t.evidencePreservation}
                                    </CardTitle>
                                    <CardDescription>
                                        {language === "bn"
                                            ? "আপনার ডিজিটাল প্রমাণ নিরাপদে সংরক্ষণ করুন"
                                            : "Securely preserve your digital evidence"}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                                        <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                                        <p className="text-sm text-muted-foreground">
                                            {language === "bn"
                                                ? "ফাইল আপলোড করতে ক্লিক করুন বা ড্র্যাগ করুন"
                                                : "Click to upload or drag and drop files"}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            {language === "bn"
                                                ? "স্ক্রিনশট, ভিডিও, অডিও, ডকুমেন্ট"
                                                : "Screenshots, Videos, Audio, Documents"}
                                        </p>
                                    </div>
                                    <Button className="w-full">
                                        <Shield className="h-4 w-4 mr-2" />
                                        {t.uploadEvidence}
                                    </Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* Lawyer Matching */}
                        <TabsContent value="lawyers">
                            <div className="space-y-4">
                                <Card className="border-2 mb-6">
                                    <CardContent className="pt-6">
                                        <Input
                                            placeholder={t.selectDistrict}
                                            className="mb-4"
                                        />
                                    </CardContent>
                                </Card>

                                {t.lawyers.map((lawyer: any) => (
                                    <Card key={lawyer.id} className="border-2 hover:shadow-lg transition-all">
                                        <CardHeader>
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-start gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                                        <User className="h-6 w-6 text-primary" />
                                                    </div>
                                                    <div>
                                                        <CardTitle className="text-xl">{lawyer.name}</CardTitle>
                                                        <div className="flex items-center gap-2 mt-2">
                                                            <Badge variant="outline">{lawyer.district}</Badge>
                                                            <Badge className="bg-primary/20 text-primary">
                                                                {lawyer.specialization}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="flex items-center gap-1 text-warning">
                                                        {[...Array(5)].map((_, i) => (
                                                            <span key={i}>★</span>
                                                        ))}
                                                    </div>
                                                    <p className="text-sm text-muted-foreground">{lawyer.rating}</p>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <div className="grid grid-cols-2 gap-4 mb-4">
                                                <div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {language === "bn" ? "অভিজ্ঞতা" : "Experience"}
                                                    </p>
                                                    <p className="font-semibold">{lawyer.experience}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-muted-foreground">
                                                        {language === "bn" ? "মামলা পরিচালিত" : "Cases Handled"}
                                                    </p>
                                                    <p className="font-semibold">{lawyer.cases}</p>
                                                </div>
                                            </div>
                                            <Button className="w-full">
                                                <Phone className="h-4 w-4 mr-2" />
                                                {language === "bn" ? "যোগাযোগ করুন" : "Contact"}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </TabsContent>

                        {/* Emergency Hotline */}
                        <TabsContent value="hotline">
                            <Card className="border-2 bg-gradient-to-br from-alert/10 to-alert/5">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-2xl">
                                        <Phone className="h-8 w-8 text-alert" />
                                        {t.emergencyHotline}
                                    </CardTitle>
                                    <CardDescription className="text-base">
                                        {language === "bn"
                                            ? "জরুরি আইনি সহায়তার জন্য ২৪/৭ উপলব্ধ"
                                            : "Available 24/7 for emergency legal assistance"}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="text-center py-8">
                                        <p className="text-6xl font-bold text-alert mb-4">16999</p>
                                        <p className="text-lg text-muted-foreground mb-6">
                                            {language === "bn" ? "টোল-ফ্রি হটলাইন" : "Toll-Free Hotline"}
                                        </p>
                                        <Button size="lg" className="bg-alert hover:bg-alert/90 text-alert-foreground">
                                            <Phone className="h-5 w-5 mr-2" />
                                            {t.callNow}
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
                                        <div className="text-center">
                                            <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                                            <p className="font-semibold">24/7</p>
                                            <p className="text-sm text-muted-foreground">
                                                {language === "bn" ? "সর্বদা উপলব্ধ" : "Always Available"}
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <Shield className="h-8 w-8 mx-auto mb-2 text-success" />
                                            <p className="font-semibold">
                                                {language === "bn" ? "গোপনীয়" : "Confidential"}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {language === "bn" ? "সম্পূর্ণ গোপনীয়তা" : "Complete Privacy"}
                                            </p>
                                        </div>
                                        <div className="text-center">
                                            <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-info" />
                                            <p className="font-semibold">
                                                {language === "bn" ? "বিনামূল্যে" : "Free"}
                                            </p>
                                            <p className="text-sm text-muted-foreground">
                                                {language === "bn" ? "কোন খরচ নেই" : "No Cost"}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </section>

            <Footer language={language} />
        </div>
    );
};

export default LegalSupport;
