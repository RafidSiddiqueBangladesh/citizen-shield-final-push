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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Users,
    MapPin,
    Camera,
    FileText,
    Upload,
    CheckCircle2,
    Clock,
    TrendingUp,
} from "lucide-react";

const FieldMonitor = () => {
    const [language, setLanguage] = useState<"bn" | "en">("bn");
    const [theme, setTheme] = useState<"light" | "dark">("light");

    const content = {
        bn: {
            title: "ফিল্ড মনিটর ড্যাশবোর্ড",
            subtitle: "স্থানীয় প্রকল্প এবং নির্বাচনী কার্যক্রম পর্যবেক্ষণ করুন",
            submitReport: "রিপোর্ট জমা দিন",
            myReports: "আমার রিপোর্ট",
            leaderboard: "লিডারবোর্ড",
            newReport: "নতুন রিপোর্ট",
            location: "অবস্থান",
            category: "বিভাগ",
            description: "বিবরণ",
            uploadPhotos: "ছবি আপলোড করুন",
            submit: "জমা দিন",
            totalReports: "মোট রিপোর্ট",
            pointsEarned: "অর্জিত পয়েন্ট",
            rank: "র‍্যাঙ্ক",
            categories: [
                "নির্বাচন পর্যবেক্ষণ",
                "প্রকল্প অগ্রগতি",
                "দুর্নীতি সন্দেহ",
                "জনসেবা মান",
                "অবকাঠামো উন্নয়ন",
            ],
            reports: [
                {
                    id: 1,
                    title: "স্কুল নির্মাণ প্রকল্প পরিদর্শন",
                    location: "ঢাকা",
                    status: "verified",
                    points: 100,
                    date: "২ দিন আগে",
                },
                {
                    id: 2,
                    title: "ভোটার নিবন্ধন কেন্দ্র পর্যবেক্ষণ",
                    location: "চট্টগ্রাম",
                    status: "pending",
                    points: 0,
                    date: "১ সপ্তাহ আগে",
                },
            ],
            topMonitors: [
                { name: "আহমেদ করিম", reports: 45, points: 4500 },
                { name: "ফাতিমা খান", reports: 38, points: 3800 },
                { name: "রহিম উদ্দিন", reports: 32, points: 3200 },
            ],
        },
        en: {
            title: "Field Monitor Dashboard",
            subtitle: "Monitor local projects and election activities",
            submitReport: "Submit Report",
            myReports: "My Reports",
            leaderboard: "Leaderboard",
            newReport: "New Report",
            location: "Location",
            category: "Category",
            description: "Description",
            uploadPhotos: "Upload Photos",
            submit: "Submit",
            totalReports: "Total Reports",
            pointsEarned: "Points Earned",
            rank: "Rank",
            categories: [
                "Election Monitoring",
                "Project Progress",
                "Corruption Suspicion",
                "Public Service Quality",
                "Infrastructure Development",
            ],
            reports: [
                {
                    id: 1,
                    title: "School Construction Project Inspection",
                    location: "Dhaka",
                    status: "verified",
                    points: 100,
                    date: "2 days ago",
                },
                {
                    id: 2,
                    title: "Voter Registration Center Monitoring",
                    location: "Chattogram",
                    status: "pending",
                    points: 0,
                    date: "1 week ago",
                },
            ],
            topMonitors: [
                { name: "Ahmed Karim", reports: 45, points: 4500 },
                { name: "Fatima Khan", reports: 38, points: 3800 },
                { name: "Rahim Uddin", reports: 32, points: 3200 },
            ],
        },
    };

    const t = content[language];

    const statusColors = {
        verified: "bg-success/20 text-success border-success/50",
        pending: "bg-warning/20 text-warning border-warning/50",
        rejected: "bg-alert/20 text-alert border-alert/50",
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
                        <Users className="h-5 w-5 text-primary-foreground" />
                        <span className="text-sm font-medium text-primary-foreground">
                            {language === "bn" ? "১,২০০+ সক্রিয় মনিটর" : "1,200+ Active Monitors"}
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

            {/* Stats */}
            <section className="py-8 px-4 sm:px-6 lg:px-8 bg-muted/30">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card className="border-2">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">{t.totalReports}</p>
                                        <p className="text-3xl font-bold text-foreground">12</p>
                                    </div>
                                    <FileText className="h-12 w-12 text-primary" />
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="border-2">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">{t.pointsEarned}</p>
                                        <p className="text-3xl font-bold text-success">1,200</p>
                                    </div>
                                    <TrendingUp className="h-12 w-12 text-success" />
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="border-2">
                            <CardContent className="pt-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">{t.rank}</p>
                                        <p className="text-3xl font-bold text-info">#15</p>
                                    </div>
                                    <TrendingUp className="h-12 w-12 text-info" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Tabs defaultValue="submit" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 mb-8">
                            <TabsTrigger value="submit">
                                <Upload className="h-4 w-4 mr-2" />
                                {t.submitReport}
                            </TabsTrigger>
                            <TabsTrigger value="reports">
                                <FileText className="h-4 w-4 mr-2" />
                                {t.myReports}
                            </TabsTrigger>
                            <TabsTrigger value="leaderboard">
                                <TrendingUp className="h-4 w-4 mr-2" />
                                {t.leaderboard}
                            </TabsTrigger>
                        </TabsList>

                        {/* Submit Report Tab */}
                        <TabsContent value="submit">
                            <Card className="border-2">
                                <CardHeader>
                                    <CardTitle>{t.newReport}</CardTitle>
                                    <CardDescription>
                                        {language === "bn"
                                            ? "আপনার পর্যবেক্ষণ রিপোর্ট জমা দিন এবং পয়েন্ট অর্জন করুন"
                                            : "Submit your monitoring report and earn points"}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">{t.location}</label>
                                        <Input placeholder={language === "bn" ? "যেমন: ঢাকা, মিরপুর" : "e.g., Dhaka, Mirpur"} />
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">{t.category}</label>
                                        <select className="w-full px-3 py-2 border rounded-md">
                                            {t.categories.map((cat, i) => (
                                                <option key={i}>{cat}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-sm font-medium mb-2 block">{t.description}</label>
                                        <Textarea className="min-h-[120px]" />
                                    </div>
                                    <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                                        <Camera className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                                        <p className="text-sm text-muted-foreground">{t.uploadPhotos}</p>
                                    </div>
                                    <Button className="w-full">
                                        <Upload className="h-4 w-4 mr-2" />
                                        {t.submit}
                                    </Button>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        {/* My Reports Tab */}
                        <TabsContent value="reports">
                            <div className="space-y-4">
                                {t.reports.map((report: any) => (
                                    <Card key={report.id} className="border-2">
                                        <CardHeader>
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <CardTitle className="text-xl">{report.title}</CardTitle>
                                                    <div className="flex items-center gap-2 mt-2">
                                                        <Badge variant="outline">
                                                            <MapPin className="h-3 w-3 mr-1" />
                                                            {report.location}
                                                        </Badge>
                                                        <Badge className={statusColors[report.status as keyof typeof statusColors]}>
                                                            {report.status === "verified" && <CheckCircle2 className="h-3 w-3 mr-1" />}
                                                            {report.status === "pending" && <Clock className="h-3 w-3 mr-1" />}
                                                            {report.status}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-2xl font-bold text-success">+{report.points}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {language === "bn" ? "পয়েন্ট" : "points"}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-sm text-muted-foreground">{report.date}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </TabsContent>

                        {/* Leaderboard Tab */}
                        <TabsContent value="leaderboard">
                            <Card className="border-2">
                                <CardHeader>
                                    <CardTitle>{t.leaderboard}</CardTitle>
                                    <CardDescription>
                                        {language === "bn" ? "শীর্ষ ফিল্ড মনিটর" : "Top Field Monitors"}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {t.topMonitors.map((monitor: any, index: number) => (
                                            <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${index === 0 ? "bg-warning/20 text-warning" :
                                                            index === 1 ? "bg-muted" :
                                                                "bg-muted/50"
                                                        }`}>
                                                        #{index + 1}
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold">{monitor.name}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {monitor.reports} {language === "bn" ? "রিপোর্ট" : "reports"}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-xl font-bold text-success">{monitor.points}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {language === "bn" ? "পয়েন্ট" : "points"}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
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

export default FieldMonitor;
