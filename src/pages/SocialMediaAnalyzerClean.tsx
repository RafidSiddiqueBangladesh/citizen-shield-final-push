// src/pages/SocialMediaAnalyzer.tsx
import React, { useMemo, useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Youtube, Facebook, Twitter, Eye, Clock } from "lucide-react";

const MOCK_YOUTUBE_VIDEOS = [
  { id: "5k1XKcM2F6I", title: "Bangladesh Election 2024 - Campaign Highlights (Dhaka)" },
  { id: "2Yx8Qz7P9Ls", title: "Election Debate: Candidate Interviews - Bangladesh" },
  { id: "7QmN3vH4TzA", title: "How to register to vote in Bangladesh - Step by step" },
  { id: "6RjH9bW2KxU", title: "Polling Day Report - Bangladesh Election Observers" },
  { id: "1ZpN0fC8LqV", title: "Campaign Rally - Major Party Speech (Bangladesh)" },
];

const MOCK_FACEBOOK_POSTS = [
  { id: 1, title: "New Election Updates", source: "BDNews24", reactions: "12K", shares: "3K", time: "2h ago" },
  { id: 2, title: "Voter Awareness Campaign", source: "Prothom Alo", reactions: "8K", shares: "1K", time: "5h ago" },
];

const MOCK_TWITTER_TRENDS = [
  { id: 1, title: "#Election2024", tweets: "125K", time: "Trending Now" },
  { id: 2, title: "#VoteBangladesh", tweets: "85K", time: "Trending Now" },
];

const SocialMediaAnalyzer: React.FC = () => {
  const { language } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const youtubeVideos = useMemo(() => MOCK_YOUTUBE_VIDEOS, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} />

      <main className="max-w-7xl mx-auto py-12 px-4 space-y-8">
        <h1 className="text-3xl font-bold">
          {language === "bn" ? "সোশ্যাল মিডিয়া বিশ্লেষণ" : "Social Media Analyzer"}
        </h1>

        <Tabs defaultValue="youtube">
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="youtube" className="flex items-center justify-center gap-2">
              <Youtube className="h-4 w-4 text-red-500" /> YouTube
            </TabsTrigger>
            <TabsTrigger value="facebook" className="flex items-center justify-center gap-2">
              <Facebook className="h-4 w-4 text-blue-600" /> Facebook
            </TabsTrigger>
            <TabsTrigger value="twitter" className="flex items-center justify-center gap-2">
              <Twitter className="h-4 w-4 text-sky-500" /> Twitter
            </TabsTrigger>
          </TabsList>

          {/* YouTube Tab */}
          <TabsContent value="youtube">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="font-semibold mb-3">{language === "bn" ? "ভিডিও তালিকা" : "Video List"}</h3>
                <div className="space-y-3">
                  {youtubeVideos.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVideo(v.id)}
                      className="w-full text-left p-3 border rounded hover:bg-muted transition"
                    >
                      <div className="font-medium">{v.title}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <h3 className="font-semibold mb-3">{language === "bn" ? "ভিডিও দেখুন" : "Watch Video"}</h3>
                {selectedVideo ? (
                  <div className="aspect-video bg-black rounded overflow-hidden">
                    <iframe
                      title="selected-video"
                      src={`https://www.youtube.com/embed/${selectedVideo}`}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                ) : (
                  <div className="p-8 border rounded text-muted-foreground">
                    {language === "bn" ? "কোনো ভিডিও নির্বাচন করা হয়নি" : "No video selected"}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Facebook Tab */}
          <TabsContent value="facebook">
            <h3 className="font-semibold mb-4">{language === "bn" ? "ফেসবুক পোস্ট" : "Facebook Posts"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_FACEBOOK_POSTS.map((post) => (
                <Card key={post.id} className="border hover:shadow-lg transition">
                  <CardHeader>
                    <CardTitle>{post.title}</CardTitle>
                    <CardDescription>{post.source}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex justify-between text-sm text-muted-foreground">
                    <span>❤ {post.reactions}</span>
                    <span>🔁 {post.shares}</span>
                    <span>⏱ {post.time}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-4 text-center text-muted-foreground">More coming soon...</div>
          </TabsContent>

          {/* Twitter Tab */}
          <TabsContent value="twitter">
            <h3 className="font-semibold mb-4">{language === "bn" ? "টুইটার ট্রেন্ড" : "Twitter Trends"}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_TWITTER_TRENDS.map((trend) => (
                <Card key={trend.id} className="border hover:shadow-lg transition">
                  <CardHeader>
                    <CardTitle>{trend.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {language === "bn" ? `টুইট সংখ্যা: ${trend.tweets}` : `Tweets: ${trend.tweets}`} - {trend.time}
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-4 text-center text-muted-foreground">More coming soon...</div>
          </TabsContent>
        </Tabs>
      </main>

      <Footer language={language} />
    </div>
  );
};

export default SocialMediaAnalyzer;
