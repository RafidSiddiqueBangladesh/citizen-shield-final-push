import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { BookOpen, Users, Video } from "lucide-react";

const DigitalLiteracy = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [searchParams] = useSearchParams();

  const selectedVideoId = searchParams.get("video");

  const content = {
    bn: {
      title: "স্থানীয় ভাষায় ডিজিটাল সাক্ষরতা",
      desc: "ভোটার শিক্ষা, অধিকার সচেতনতা ও ভুয়া তথ্য শনাক্তকরণ প্রশিক্ষণ",
      stat: "৫০,০০০+ শিক্ষার্থী",
      items: [
        "ফেক নিউজ চিনবেন যেভাবে",
        "সোশ্যাল মিডিয়ায় নিরাপদ থাকা",
        "ডিজিটাল অধিকার ও দায়িত্ব",
      ],
      videos: [
        { title: "নতুন ভোটার হওয়ার নিয়ম", id: "0ZyIfEc5TDo" },
        { title: "ভোটদান প্রক্রিয়া (ওভারসিজ ভোটার সহ)", id: "SrzTTvbatWA" },
        { title: "নকল-ভোটার / মিথ্যা খবর সচেতনতা", id: "3S1iYtEv_F0" },
      ],
    },
    en: {
      title: "Digital Literacy & Voting Education",
      desc: "Voter education, rights awareness & misinformation detection training",
      stat: "50,000+ learners reached",
      items: [
        "How to identify fake news",
        "Staying safe on social media",
        "Digital rights & responsibilities",
      ],
      videos: [
        { title: "How to Register as a Voter (Bangladesh)", id: "0ZyIfEc5TDo" },
        { title: "How Overseas Bangladeshis Can Vote", id: "SrzTTvbatWA" },
        { title: "Fake Voter / Fake-news Awareness", id: "3S1iYtEv_F0" },
      ],
    },
  };

  const t = content[language];

  const activeVideo =
    t.videos.find((v) => v.id === selectedVideoId) || t.videos[0];

  return (
    <div className="min-h-screen bg-background">
      <LanguageToggle
        language={language}
        onToggle={() => setLanguage(language === "bn" ? "en" : "bn")}
      />

      <Navigation language={language} />

      <section className="py-12 px-4 max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" /> {t.title}
            </CardTitle>
            <CardDescription>{t.desc}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-muted-foreground mb-4">
              <Users className="h-4 w-4" /> {t.stat}
            </div>
            <ul className="list-disc ml-5 space-y-2">
              {t.items.map((i, idx) => (
                <li key={idx}>{i}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* ✅ MAIN SELECTED VIDEO */}
        <Card className="border-2 border-primary shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Video className="h-5 w-5" /> {activeVideo.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full rounded-md"
              />
            </div>
          </CardContent>
        </Card>

        {/* ✅ OTHER VIDEOS */}
        <div className="grid md:grid-cols-2 gap-6">
          {t.videos
            .filter((v) => v.id !== activeVideo.id)
            .map((video) => (
              <Card key={video.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5" /> {video.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative aspect-video">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.id}`}
                      title={video.title}
                      className="absolute inset-0 w-full h-full rounded-md"
                      allowFullScreen
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>

      <Footer language={language} />
    </div>
  );
};

export default DigitalLiteracy;
