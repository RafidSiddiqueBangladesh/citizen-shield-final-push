import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/use-toast";
import { Shield, Phone, Upload } from "lucide-react";

const Report = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [anonymous, setAnonymous] = useState(false);
  const { toast } = useToast();

  const content = {
    bn: {
      title: "দুর্নীতি রিপোর্ট করুন",
      subtitle: "আপনার তথ্য সুরক্ষিত এবং গোপনীয় থাকবে",
      caseGenerated: "কেস নম্বর তৈরি হয়েছে",
      form: {
        type: "রিপোর্টের ধরন",
        typeOptions: {
          corruption: "দুর্নীতি",
          election: "নির্বাচনী অনিয়ম",
          tender: "টেন্ডার জালিয়াতি",
          project: "প্রকল্প অনিয়ম",
          other: "অন্যান্য",
        },
        district: "জেলা",
        location: "নির্দিষ্ট স্থান/এলাকা",
        description: "বিস্তারিত বিবরণ",
        descriptionPlaceholder: "কী ঘটেছে তা বিস্তারিত লিখুন...",
        evidence: "প্রমাণ আপলোড করুন (ঐচ্ছিক)",
        contact: "যোগাযোগের তথ্য",
        name: "নাম",
        phone: "ফোন নম্বর",
        email: "ইমেইল (ঐচ্ছিক)",
        anonymous: "আমি বেনামে রিপোর্ট করতে চাই",
        submit: "রিপোর্ট জমা দিন",
        helpline: "অথবা কল করুন: ১৬৯৯৯",
      },
      security: [
        "🔒 সম্পূর্ণ এনক্রিপ্টেড যোগাযোগ",
        "🔐 কোনো IP লগিং নেই (বেনামে মোডে)",
        "✅ ২৪ ঘন্টার মধ্যে স্বীকৃতি",
        "📱 SMS এর মাধ্যমে কেস ট্র্যাকিং",
      ],
    },
    en: {
      title: "Report Corruption",
      subtitle: "Your information is secure and confidential",
      caseGenerated: "Case number generated",
      form: {
        type: "Report Type",
        typeOptions: {
          corruption: "Corruption",
          election: "Election Fraud",
          tender: "Tender Fraud",
          project: "Project Irregularity",
          other: "Other",
        },
        district: "District",
        location: "Specific Location/Area",
        description: "Detailed Description",
        descriptionPlaceholder: "Describe what happened in detail...",
        evidence: "Upload Evidence (Optional)",
        contact: "Contact Information",
        name: "Name",
        phone: "Phone Number",
        email: "Email (Optional)",
        anonymous: "I want to report anonymously",
        submit: "Submit Report",
        helpline: "Or call: 16999",
      },
      security: [
        "🔒 Fully encrypted communication",
        "🔐 No IP logging (in anonymous mode)",
        "✅ Acknowledgment within 24 hours",
        "📱 Case tracking via SMS",
      ],
    },
  };

  const t = content[language];

  const districts = [
    "Dhaka", "Chattogram", "Rajshahi", "Khulna", "Barishal", "Sylhet", "Rangpur", "Mymensingh",
    "Comilla", "Gazipur", "Narayanganj", "Tangail", "Jamalpur", "Sherpur", "Netrokona",
    "Kishoreganj", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Thakurgaon",
    "Dinajpur", "Gaibandha", "Rangpur", "Bogura", "Joypurhat", "Naogaon", "Natore",
    "Chapainawabganj", "Pabna", "Rajshahi", "Sirajganj", "Bagerhat", "Chuadanga",
    "Jessore", "Jhenaidah", "Khulna", "Kushtia", "Magura", "Meherpur", "Narail", "Satkhira",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const caseNumber = `BD-${Date.now().toString().slice(-8)}`;
    
    toast({
      title: t.caseGenerated,
      description: `${language === "bn" ? "আপনার কেস নম্বর" : "Your case number"}: ${caseNumber}`,
      duration: 10000,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle language={language} onToggle={() => setLanguage(language === "bn" ? "en" : "bn")} />
      <Navigation language={language} />
      
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
              <Shield className="h-5 w-5" />
              <span className="font-semibold">{language === "bn" ? "সুরক্ষিত রিপোর্টিং" : "Secure Reporting"}</span>
            </div>
            <h1 className="text-4xl font-bold text-foreground">{t.title}</h1>
            <p className="text-lg text-muted-foreground">{t.subtitle}</p>
          </div>

          {/* Security Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {t.security.map((item, index) => (
              <div key={index} className="bg-success/10 text-success px-4 py-3 rounded-lg text-sm font-medium text-center">
                {item}
              </div>
            ))}
          </div>

          {/* Report Form */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">{t.form.type}</CardTitle>
              <CardDescription>{language === "bn" ? "সকল ক্ষেত্র পূরণ করুন" : "Fill in all required fields"}</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Report Type */}
                <div className="space-y-2">
                  <Label htmlFor="type">{t.form.type} *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder={t.form.typeOptions.corruption} />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(t.form.typeOptions).map(([key, value]) => (
                        <SelectItem key={key} value={key}>{value}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* District */}
                <div className="space-y-2">
                  <Label htmlFor="district">{t.form.district} *</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder={t.form.district} />
                    </SelectTrigger>
                    <SelectContent>
                      {districts.map((district) => (
                        <SelectItem key={district} value={district}>{district}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">{t.form.location} *</Label>
                  <Input id="location" required placeholder={t.form.location} />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">{t.form.description} *</Label>
                  <Textarea
                    id="description"
                    required
                    rows={6}
                    placeholder={t.form.descriptionPlaceholder}
                  />
                </div>

                {/* Evidence Upload */}
                <div className="space-y-2">
                  <Label>{t.form.evidence}</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      {language === "bn" ? "ফাইল আপলোড করতে ক্লিক করুন" : "Click to upload files"}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {language === "bn" ? "PDF, ছবি, ভিডিও (সর্বোচ্চ ১০০MB)" : "PDF, images, videos (max 100MB)"}
                    </p>
                  </div>
                </div>

                {/* Anonymous Toggle */}
                <div className="flex items-center space-x-2 p-4 bg-muted/50 rounded-lg">
                  <Checkbox
                    id="anonymous"
                    checked={anonymous}
                    onCheckedChange={(checked) => setAnonymous(checked as boolean)}
                  />
                  <Label htmlFor="anonymous" className="cursor-pointer">
                    {t.form.anonymous}
                  </Label>
                </div>

                {/* Contact Information (only if not anonymous) */}
                {!anonymous && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">{t.form.contact}</h3>
                    <div className="space-y-2">
                      <Label htmlFor="name">{t.form.name} *</Label>
                      <Input id="name" required placeholder={t.form.name} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">{t.form.phone} *</Label>
                      <Input id="phone" required type="tel" placeholder="+880 1XXX-XXXXXX" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t.form.email}</Label>
                      <Input id="email" type="email" placeholder="email@example.com" />
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <Button type="submit" size="lg" className="w-full bg-alert hover:bg-alert/90 text-alert-foreground">
                  {t.form.submit}
                </Button>

                {/* Helpline Alternative */}
                <div className="text-center pt-4 border-t">
                  <p className="text-sm text-muted-foreground mb-2">{t.form.helpline}</p>
                  <Button variant="outline" size="lg" className="gap-2">
                    <Phone className="h-5 w-5" />
                    <span className="text-xl font-bold">16999</span>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default Report;
