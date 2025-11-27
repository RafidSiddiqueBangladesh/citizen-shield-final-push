// src/components/SocialMediaWidget.tsx
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Youtube, Eye, Clock, CheckCircle2, TrendingUp, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom"; // This is needed for redirecting to the Analyzer page

interface SocialMediaWidgetProps {
  language: "bn" | "en";
}

const SocialMediaWidget = ({ language }: SocialMediaWidgetProps) => {
  const navigate = useNavigate();

  const content = {
    bn: {
      title: "সোশ্যাল মিডিয়া ট্রেন্ডিং",
      youtube: [
        {
          // ভিডিও ১: নির্বাচন পদ্ধতি (Updated with working ID)
          title: "জানা গেল নির্বাচন পদ্ধতি ও আসন সংখ্যা | Election Procedure",
          channel: "Protidiner Bangladesh",
          views: "৮.২K",
          time: "১০ মাস আগে",
          verified: true,
          trending: false,
          url: "https://www.youtube.com/watch?v=wUx-akyiqmE",
        },
        {
          // ভিডিও ২: নতুন ভোটার হওয়ার নিয়ম (Updated with working ID)
          title: "জেনে নিন নতুন ভোটার হওয়ার নিয়ম | Voter | Election | Somoy TV",
          channel: "Somoy TV",
          views: "১৫K",
          time: "১১ দিন আগে",
          verified: true,
          trending: true,
          url: "https://www.youtube.com/watch?v=0ZyIfEc5TDo",
        },
      ],
    },
    en: {
      title: "Social Media Trending",
      youtube: [
        {
          title: "Know the Election Procedure and Seat Count | Election Procedure",
          channel: "Protidiner Bangladesh",
          views: "8.2K",
          time: "10 months ago",
          verified: true,
          trending: false,
          url: "https://www.youtube.com/watch?v=wUx-akyiqmE",
        },
        {
          title: "Know the Rules for Becoming a New Voter | Voter | Election | Somoy TV",
          channel: "Somoy TV",
          views: "15K",
          time: "11 days ago",
          verified: true,
          trending: true,
          url: "https://www.youtube.com/watch?v=0ZyIfEc5TDo",
        },
      ],
    },
  };

  const t = content[language];

  /**
   * Converts a standard YouTube watch URL to an embed URL.
   */
  const getYouTubeEmbedUrl = (url: string) => {
    const match = url.match(/v=([a-zA-Z0-9_-]+)/);
    // Added parameters for cleaner embedding
    return match ? `https://www.youtube.com/embed/${match[1]}?rel=0&modestbranding=1` : url;
  };

  return (
    <section className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">{t.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.youtube.map((video) => (
          <Card
            key={video.url} 
            className="border hover:shadow-lg transition-all cursor-pointer"
            // Click handler to redirect to the analyzer page
            onClick={() => navigate("/social-media-analyzer")} 
          >
            <CardHeader className="flex flex-col items-start gap-2 mb-2">
              <div className="flex items-center gap-2 w-full">
                <Youtube className="h-5 w-5 text-red-500 flex-shrink-0" />
                {/* Title wrapped in an external link */}
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()} // Prevents Card click from firing when clicking link
                  className="hover:underline focus:outline-none flex-grow min-w-0"
                >
                  <CardTitle className="text-lg truncate">{video.title}</CardTitle>
                </a>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open YouTube Video"
                  onClick={(e) => e.stopPropagation()} // Prevents Card click from firing when clicking link
                  className="text-muted-foreground hover:text-red-500 ml-auto flex-shrink-0"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <CardDescription className="text-sm text-muted-foreground mb-4 flex flex-wrap items-center">
                <span className="font-semibold mr-3">{video.channel}</span>
                {video.verified && (
                  <Badge className="ml-2 bg-green-100 text-green-700 border-green-700/50">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Verified
                  </Badge>
                )}
                {video.trending && (
                  <Badge className="ml-2 bg-red-100 text-red-700 border-red-700/50">
                    <TrendingUp className="h-3 w-3 mr-1" /> Trending
                  </Badge>
                )}
              </CardDescription>

              <div className="relative pb-[56.25%] h-0 rounded-md overflow-hidden">
                <iframe
                  src={getYouTubeEmbedUrl(video.url)}
                  title={video.title}
                  className="absolute top-0 left-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                />
              </div>

              <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                <span className="flex items-center">
                  <Eye className="inline-block h-4 w-4 mr-1" />
                  {video.views}
                </span>
                <span className="flex items-center">
                  <Clock className="inline-block h-4 w-4 mr-1" />
                  {video.time}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default SocialMediaWidget;