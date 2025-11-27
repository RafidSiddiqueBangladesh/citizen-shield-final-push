// src/pages/SocialMediaAnalyzer.tsx
import { useState, useMemo } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import LanguageToggle from "@/components/LanguageToggle";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Video, Youtube, Facebook, Twitter } from "lucide-react";

const SocialMediaTrending = () => {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"youtube" | "facebook" | "twitter">(
    "youtube"
  );

  // --- নতুন যাচাইকৃত ভিডিও আইডি: জামুনা টিভি ও বাংলাভিশন শো সহ ---
  const YOUTUBE_VIDEOS = useMemo(() => [
    { 
      // ✅ আপডেট করা হয়েছে: জামুনা টিভি টকশো
      title: { bn: "নিরাপত্তা উপদেষ্টা ভারতে | রাজনীতি (জামুনা টিভি)", en: "National Security Advisor in India | Politics (Jamuna TV)" }, 
      id: "WzNr9MHvXiU", 
    },
    { 
      // যাচাইকৃত আইডি ২: চ্যানেল ২৪ টকশো
      title: { bn: "রাজনীতির তর্ক-বিতর্ক: মুক্তবাক (চ্যানেল ২৪)", en: "Political Debate: Muktobak (Channel 24)" }, 
      id: "yXJJDbiBDTU", 
    },
    { 
      // ✅ আপডেট করা হয়েছে: বাংলাভিশন টকশো
      title: { bn: "পাবলিক পার্লামেন্ট (বাংলাভিশন টকশো)", en: "Public Parliament (BanglaVision Talk Show)" }, 
      id: "bXjvNh7sE5s", 
    },
    { 
      // যাচাইকৃত আইডি ৪: জিটিভি টকশো
      title: { bn: "নির্বাচন ও প্রস্তুতি : টাইমলাইন বাংলাদেশ", en: "Election and Preparation: Timeline Bangladesh" }, 
      id: "6SU-ml3ug8s", 
    },
  ], []);

  const selectedVideoId = searchParams.get("video");

  const t = YOUTUBE_VIDEOS;
  
  // URL এ নির্দিষ্ট করা ভিডিও না থাকলে, প্রথম ভিডিওটি সক্রিয় হবে
  const activeVideo = t.find((v) => v.id === selectedVideoId) || t[0];

  const changeVideo = (id: string) => {
    navigate(`/social-trending?video=${id}`, { replace: true });
  };
  
  // ট্যাব এবং UI টেক্সটের জন্য অনুবাদের ফাংশন
  const getTabLabel = (tab: string, lang: "bn" | "en") => {
    if (lang === "bn") {
      switch (tab) {
        case "youtube": return "ইউটিউব";
        case "facebook": return "ফেসবুক";
        case "twitter": return "টুইটার";
        default: return tab;
      }
    }
    return tab.charAt(0).toUpperCase() + tab.slice(1);
  };
  
  // ট্যাবের আইকন
  const getTabIcon = (tab: string) => {
    switch (tab) {
        case "youtube": return <Youtube className="h-4 w-4 mr-2 text-red-600" />;
        case "facebook": return <Facebook className="h-4 w-4 mr-2 text-blue-600" />;
        case "twitter": return <Twitter className="h-4 w-4 mr-2 text-sky-500" />;
        default: return null;
    }
  };

  // বিভাগীয় শিরোনামের অনুবাদ
  const getTranslatedTitle = (lang: "bn" | "en") => {
      return lang === "bn" ? "বাংলাদেশের জনপ্রিয় টকশো ভিডিও" : "Bangladesh Popular Talk Show Videos";
  };
  
  // প্লেসহোল্ডার টেক্সটের অনুবাদ
  const getTranslatedPlaceholder = (platform: string, lang: "bn" | "en") => {
      const platformBn = platform === 'facebook' ? 'ফেসবুক' : 'টুইটার';
      const platformEn = platform.charAt(0).toUpperCase() + platform.slice(1);
      
      return lang === "bn" 
          ? `${platformBn} ট্রেন্ডিং – শীঘ্রই এই অংশে ডেটা যুক্ত করা হবে।` 
          : `${platformEn} trending – Data will be added to this section soon.`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <Navigation language={language} />

      {/* Language Toggle */}
      <div className="flex justify-end pr-6 pt-2">
        <LanguageToggle
          language={language}
          onToggle={() => setLanguage(language === "bn" ? "en" : "bn")}
        />
      </div>

      {/* TAB NAVIGATION: Bangla/English consistency ensured */}
      <div className="max-w-6xl mx-auto px-6 pt-4 pb-2 border-b border-gray-300">
        <div className="flex gap-4">
          {["youtube", "facebook", "twitter"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition ${
                activeTab === tab
                  ? "bg-white text-primary border border-primary shadow-sm"
                  : "text-muted-foreground hover:bg-gray-100 hover:text-foreground"
              }`}
            >
                {getTabIcon(tab)}
              {getTabLabel(tab, language)}
            </button>
          ))}
        </div>
      </div>

      <section className="py-8 px-6 max-w-6xl mx-auto space-y-8">
        
        {/* YOUTUBE CONTENT */}
        {activeTab === "youtube" && (
          <>
            <h2 className="text-xl font-semibold border-b pb-2 mb-4">
                <Video className="inline-block h-5 w-5 mr-2 text-green-600" />
                {getTranslatedTitle(language)}
            </h2>
            
            {/* MAIN VIDEO */}
            <Card className="border-2 border-primary shadow-lg mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Video className="h-5 w-5" /> 
                  {/* সক্রিয় ভিডিওর টাইটেল ভাষা অনুযায়ী পরিবর্তিত হবে */}
                  {activeVideo.title[language]}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video">
                  <iframe
                    // নতুন যাচাইকৃত আইডি ব্যবহার করা হয়েছে
                    src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                    title={activeVideo.title.en}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full rounded-md"
                  />
                </div>
              </CardContent>
            </Card>

            {/* OTHER VIDEOS */}
            <div className="grid md:grid-cols-2 gap-6">
              {t.filter((v) => v.id !== activeVideo.id).map((video) => (
                <Card
                  key={video.id}
                  onClick={() => changeVideo(video.id)}
                  className="cursor-pointer hover:border-primary transition"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <Video className="h-4 w-4 text-red-500" /> 
                      {/* অন্যান্য ভিডিওর টাইটেল ভাষা অনুযায়ী পরিবর্তিত হবে */}
                      {video.title[language]}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-2">
                    <div className="relative aspect-video">
                      <iframe
                        // যাচাইকৃত আইডি ব্যবহার করা হয়েছে
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title.en}
                        allowFullScreen
                        className="absolute inset-0 w-full h-full rounded-md pointer-events-none"
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* FACEBOOK CONTENT */}
        {activeTab === "facebook" && (
          <Card className="mb-6">
            <CardContent className="p-6 text-muted-foreground text-center">
              {getTranslatedPlaceholder('facebook', language)}
            </CardContent>
          </Card>
        )}

        {/* TWITTER CONTENT */}
        {activeTab === "twitter" && (
          <Card className="mb-6">
            <CardContent className="p-6 text-muted-foreground text-center">
              {getTranslatedPlaceholder('twitter', language)}
            </CardContent>
          </Card>
        )}
      </section>

      <Footer language={language} />
    </div>
  );
};

export default SocialMediaTrending;