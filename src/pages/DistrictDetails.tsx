import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    MapPin,
    ShieldAlert,
    AlertTriangle,
    CheckCircle2,
    XCircle,
    Clock,
    FileText,
    TrendingUp,
    Users,
    Building,
    ArrowLeft
} from "lucide-react";

const DistrictDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [language, setLanguage] = useState<"bn" | "en">("bn");

    const datasets: Record<string, any> = {
        "1": {
            name: { bn: "সিলেট", en: "Sylhet" },
            riskScore: 38,
            totalReports: 720,
            resolved: 520,
            pending: 200,
            womenSafety: {
                harassmentReports: 126,
                riskLevel: "Medium",
                hotspots: ["Sylhet Sadar", "Zindabazar"],
                sources: ["Bangladesh Mahila Parishad", "ASK", "The Daily Star"]
            },
            corruption: [
                {
                    id: 1,
                    title: { bn: "সড়ক নির্মাণে মানহীনতা", en: "Poor quality in road construction" },
                    location: { bn: "জিন্দাবাজার", en: "Zindabazar" },
                    date: "2025-01-10",
                    source: "Prothom Alo",
                    status: "action_taken",
                    details: { bn: "নির্মাণে নিম্নমানের উপকরণ ব্যবহারের অভিযোগ।", en: "Use of substandard materials alleged." },
                    govtResponse: { bn: "পুনরায় কাজের নির্দেশ", en: "Rework ordered" }
                },
                {
                    id: 2,
                    title: { bn: "হাসপাতালে ঠিকাদার নিয়োগে অনিয়ম", en: "Irregularities in contractor hiring at hospital" },
                    location: { bn: "সিলেট সদর", en: "Sylhet Sadar" },
                    date: "2025-01-05",
                    source: "The Daily Star",
                    status: "investigating",
                    details: { bn: "যোগ্যতা যাচাই ছাড়া ঠিকাদার নিযুক্তি।", en: "Contractor hired without qualification check." },
                    govtResponse: { bn: "তদন্ত চলছে", en: "Under investigation" }
                }
            ]
        },
        "2": {
            name: { bn: "চট্টগ্রাম", en: "Chattogram" },
            riskScore: 45,
            totalReports: 980,
            resolved: 600,
            pending: 380,
            womenSafety: {
                harassmentReports: 248,
                riskLevel: "High",
                hotspots: ["Agrabad", "GEC Circle"],
                sources: ["BMP", "ASK", "Ittefaq"]
            },
            corruption: [
                {
                    id: 1,
                    title: { bn: "বন্দর ফি অনিয়ম", en: "Port fee irregularities" },
                    location: { bn: "চট্টগ্রাম বন্দর", en: "Chattogram Port" },
                    date: "2025-01-14",
                    source: "Bdnews24",
                    status: "no_action",
                    details: { bn: "নিয়ম বহির্ভূত ফি আদায়ের অভিযোগ।", en: "Alleged unlawful fee collection." },
                    govtResponse: { bn: "কোনো পদক্ষেপ নেই", en: "No action taken" }
                },
                {
                    id: 2,
                    title: { bn: "ড্রেনেজ প্রকল্পে দুর্নীতি", en: "Corruption in drainage project" },
                    location: { bn: "AGRABAD", en: "Agrabad" },
                    date: "2025-01-03",
                    source: "TIB",
                    status: "action_taken",
                    details: { bn: "অতিরিক্ত বিলিং এবং কাজ অসম্পূর্ণ।", en: "Overbilling and incomplete work." },
                    govtResponse: { bn: "কন্ট্রাক্ট স্থগিত", en: "Contract suspended" }
                }
            ]
        },
        "3": {
            name: { bn: "রাজশাহী", en: "Rajshahi" },
            riskScore: 32,
            totalReports: 650,
            resolved: 500,
            pending: 150,
            womenSafety: {
                harassmentReports: 104,
                riskLevel: "Medium",
                hotspots: ["Shaheb Bazar", "Motihar"],
                sources: ["Daily Star", "BMP", "ASK"]
            },
            corruption: [
                {
                    id: 1,
                    title: { bn: "স্বাস্থ্য সরঞ্জামে অতিরিক্ত মূল্য", en: "Overpricing in medical equipment" },
                    location: { bn: "রাজশাহী মেডিকেল", en: "Rajshahi Medical" },
                    date: "2025-01-06",
                    source: "The Daily Star",
                    status: "action_taken",
                    details: { bn: "বাজারমূল্যের তুলনায় দ্বিগুণ দাম।", en: "Double the market price." },
                    govtResponse: { bn: "ক্রয় বাতিল", en: "Purchase canceled" }
                }
            ]
        },
        "62": {
            name: { bn: "কুড়িগ্রাম", en: "Kurigram" },
            riskScore: 68,
            totalReports: 410,
            resolved: 120,
            pending: 290,
            womenSafety: {
                harassmentReports: 198,
                riskLevel: "High",
                hotspots: ["Bhurarhat", "Nageshwari"],
                sources: ["ASK", "BMP", "Prothom Alo"]
            },
            corruption: [
                {
                    id: 1,
                    title: { bn: "রাস্তার কাজে অনিয়ম", en: "Irregularities in roadworks" },
                    location: { bn: "ভুরারহাট", en: "Bhurarhat" },
                    date: "2025-01-08",
                    source: "Prothom Alo",
                    status: "no_action",
                    details: { bn: "বাজেট থাকা সত্ত্বেও কাজ শেষ নয়।", en: "Budget allocated but work unfinished." },
                    govtResponse: { bn: "কোনো পদক্ষেপ নেই", en: "No action taken" }
                }
            ]
        }
    };

    const districtData = datasets[String(id || "")] || {
        name: { bn: "ঢাকা", en: "Dhaka" },
        riskScore: 72,
        totalReports: 1250,
        resolved: 450,
        pending: 800,
        womenSafety: {
            harassmentReports: 342,
            riskLevel: "High",
            hotspots: ["Mirpur-10", "Farmgate", "Gulshan-1"],
            sources: ["Ain o Salish Kendra (ASK)", "Bangladesh Mahila Parishad", "The Daily Star", "Prothom Alo"]
        },
        corruption: [
            {
                id: 1,
                title: { bn: "রাস্তা সংস্কারে অনিয়ম", en: "Irregularities in Road Repair" },
                location: { bn: "মিরপুর", en: "Mirpur" },
                date: "2024-03-15",
                source: "Prothom Alo",
                status: "no_action",
                details: { bn: "বাজেট বরাদ্দ থাকলেও কাজ হয়নি। ঠিকাদার লাপাত্তা।", en: "Work not done despite budget allocation. Contractor missing." },
                govtResponse: { bn: "কোনো পদক্ষেপ নেওয়া হয়নি", en: "No action taken yet" }
            },
            {
                id: 2,
                title: { bn: "হাসপাতালে ওষুধ সংকট", en: "Medicine Crisis in Hospital" },
                location: { bn: "ঢাকা মেডিকেল", en: "Dhaka Medical" },
                date: "2024-03-10",
                source: "The Daily Star",
                status: "action_taken",
                details: { bn: "রোগীরা বিনামূল্যে ওষুধ পাচ্ছেন না।", en: "Patients not receiving free medicines." },
                govtResponse: { bn: "তদন্ত কমিটি গঠন ও ওষুধ সরবরাহ শুরু", en: "Investigation committee formed and supply started" }
            },
            {
                id: 3,
                title: { bn: "ভূমি অফিসে ঘুষ বাণিজ্য", en: "Bribery in Land Office" },
                location: { bn: "তেজগাঁও", en: "Tejgaon" },
                date: "2024-02-28",
                source: "TIB Report",
                status: "investigating",
                details: { bn: "নামজারির জন্য অতিরিক্ত টাকা দাবি।", en: "Demanding extra money for mutation." },
                govtResponse: { bn: "তদন্ত চলছে", en: "Under investigation" }
            }
        ]
    };

    const content = {
        bn: {
            back: "ফিরে যান",
            overview: "সারসংক্ষেপ",
            womenSafety: "নারী নিরাপত্তা",
            corruption: "দুর্নীতি ও সুশাসন",
            riskScore: "ঝুঁকি স্কোর",
            totalReports: "মোট রিপোর্ট",
            resolved: "সমাধান হয়েছে",
            pending: "অমীমাংসিত",
            harassmentStats: "নারী নির্যাতন ও হয়রানি পরিসংখ্যান",
            hotspots: "ঝুঁকিপূর্ণ এলাকা",
            sources: "তথ্যসূত্র",
            incidentReport: "ঘটনার রিপোর্ট",
            status: "অবস্থা",
            govtAction: "সরকারি পদক্ষেপ",
            actionTaken: "পদক্ষেপ নেওয়া হয়েছে",
            noAction: "কোনো পদক্ষেপ নেই",
            investigating: "তদন্ত চলছে",
            source: "সূত্র",
            details: "বিস্তারিত"
        },
        en: {
            back: "Back",
            overview: "Overview",
            womenSafety: "Women Safety",
            corruption: "Corruption & Governance",
            riskScore: "Risk Score",
            totalReports: "Total Reports",
            resolved: "Resolved",
            pending: "Pending",
            harassmentStats: "Harassment & Violence Statistics",
            hotspots: "High Risk Areas",
            sources: "Data Sources",
            incidentReport: "Incident Reports",
            status: "Status",
            govtAction: "Govt Action",
            actionTaken: "Action Taken",
            noAction: "No Action Taken",
            investigating: "Investigating",
            source: "Source",
            details: "Details"
        }
    };

    const t = content[language];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "action_taken":
                return <Badge className="bg-success text-white hover:bg-success/90"><CheckCircle2 className="w-3 h-3 mr-1" /> {t.actionTaken}</Badge>;
            case "no_action":
                return <Badge className="bg-destructive text-white hover:bg-destructive/90"><XCircle className="w-3 h-3 mr-1" /> {t.noAction}</Badge>;
            case "investigating":
                return <Badge className="bg-warning text-black hover:bg-warning/90"><Clock className="w-3 h-3 mr-1" /> {t.investigating}</Badge>;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-background">
            <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
            <Navigation language={language} />

            <div className="container mx-auto py-8 px-4">
                <Button variant="ghost" onClick={() => navigate("/rankings")} className="mb-6">
                    <ArrowLeft className="mr-2 h-4 w-4" /> {t.back}
                </Button>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-4xl font-bold flex items-center gap-3">
                            <MapPin className="h-8 w-8 text-primary" />
                            {language === "bn" ? districtData.name.bn : districtData.name.en}
                        </h1>
                        <p className="text-muted-foreground mt-2">
                            {language === "bn" ? "জেলা বিস্তারিত রিপোর্ট ও পরিসংখ্যান" : "District detailed reports and statistics"}
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm text-muted-foreground">{t.riskScore}</p>
                            <p className={`text-3xl font-bold ${districtData.riskScore > 50 ? 'text-destructive' : 'text-success'}`}>
                                {districtData.riskScore}/100
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">{t.totalReports}</p>
                                <p className="text-3xl font-bold">{districtData.totalReports}</p>
                            </div>
                            <FileText className="h-10 w-10 text-primary/50" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">{t.resolved}</p>
                                <p className="text-3xl font-bold text-success">{districtData.resolved}</p>
                            </div>
                            <CheckCircle2 className="h-10 w-10 text-success/50" />
                        </CardContent>
                    </Card>
                    <Card>
                        <CardContent className="pt-6 flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">{t.pending}</p>
                                <p className="text-3xl font-bold text-destructive">{districtData.pending}</p>
                            </div>
                            <AlertTriangle className="h-10 w-10 text-destructive/50" />
                        </CardContent>
                    </Card>
                </div>

                <Tabs defaultValue="corruption" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-8">
                        <TabsTrigger value="corruption" className="text-lg py-3">
                            <Building className="mr-2 h-5 w-5" />
                            {t.corruption}
                        </TabsTrigger>
                        <TabsTrigger value="women_safety" className="text-lg py-3">
                            <ShieldAlert className="mr-2 h-5 w-5" />
                            {t.womenSafety}
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="corruption" className="space-y-6">
                        <div className="grid gap-6">
                            {districtData.corruption.map((item) => (
                                <Card key={item.id} className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <CardTitle className="text-xl mb-2">
                                                    {language === "bn" ? item.title.bn : item.title.en}
                                                </CardTitle>
                                                <CardDescription className="flex items-center gap-2">
                                                    <MapPin className="h-3 w-3" />
                                                    {language === "bn" ? item.location.bn : item.location.en} • {item.date}
                                                </CardDescription>
                                            </div>
                                            {getStatusBadge(item.status)}
                                        </div>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <p className="font-semibold flex items-center gap-2">
                                                    <FileText className="h-4 w-4" /> {t.details}:
                                                </p>
                                                <p className="text-muted-foreground">
                                                    {language === "bn" ? item.details.bn : item.details.en}
                                                </p>
                                                <p className="text-sm text-muted-foreground mt-2">
                                                    <span className="font-medium">{t.source}:</span> {item.source}
                                                </p>
                                            </div>
                                            <div className={`p-4 rounded-lg ${item.status === 'no_action' ? 'bg-destructive/10' :
                                                    item.status === 'action_taken' ? 'bg-success/10' : 'bg-warning/10'
                                                }`}>
                                                <p className="font-semibold flex items-center gap-2 mb-1">
                                                    <Building className="h-4 w-4" /> {t.govtAction}:
                                                </p>
                                                <p className={
                                                    item.status === 'no_action' ? 'text-destructive font-medium' :
                                                        item.status === 'action_taken' ? 'text-success font-medium' : 'text-warning-foreground font-medium'
                                                }>
                                                    {language === "bn" ? item.govtResponse.bn : item.govtResponse.en}
                                                </p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="women_safety">
                        <div className="grid md:grid-cols-2 gap-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>{t.harassmentStats}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-6">
                                        <div className="text-center p-6 bg-destructive/5 rounded-full w-48 h-48 mx-auto flex flex-col items-center justify-center border-4 border-destructive/20">
                                            <span className="text-4xl font-bold text-destructive">{districtData.womenSafety.harassmentReports}</span>
                                            <span className="text-sm text-muted-foreground mt-1">{t.totalReports}</span>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span>Risk Level</span>
                                                <span className="font-bold text-destructive">{districtData.womenSafety.riskLevel}</span>
                                            </div>
                                            <Progress value={85} className="h-2 bg-destructive/20" />
                                        </div>

                                        <div className="pt-4 border-t">
                                            <p className="text-sm font-semibold mb-2">{t.sources}:</p>
                                            <div className="flex flex-wrap gap-2">
                                                {districtData.womenSafety.sources.map((source, idx) => (
                                                    <Badge key={idx} variant="outline">{source}</Badge>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>{t.hotspots}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {districtData.womenSafety.hotspots.map((spot, idx) => (
                                            <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                                                <MapPin className="h-5 w-5 text-destructive" />
                                                <span className="font-medium">{spot}</span>
                                            </div>
                                        ))}
                                        <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
                                            <h4 className="font-semibold mb-2 flex items-center gap-2">
                                                <ShieldAlert className="h-4 w-4 text-primary" />
                                                Safety Tip
                                            </h4>
                                            <p className="text-sm text-muted-foreground">
                                                Use the "Emergency Helpline 16999" immediately if you feel unsafe in these areas.
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
            <Footer language={language} />
        </div>
    );
};

export default DistrictDetails;
