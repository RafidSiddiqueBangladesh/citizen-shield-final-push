import { useSearchParams, useNavigate } from "react-router-dom";
// Remove the internal LanguageToggle import if you only want the global one
// import LanguageToggle from "@/components/LanguageToggle"; 
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { BookOpen, Users, Video } from "lucide-react";

// 1. Define the props interface
interface DigitalLiteracyProps {
  language: "bn" | "en";
}

// 2. Accept the language prop
const DigitalLiteracy = ({ language }: DigitalLiteracyProps) => {
  // 3. REMOVED local state: const [language, setLanguage] = useState<"bn" | "en">("bn");
  
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedVideoId = searchParams.get("video");

  const content = {
    bn: {
      title: "স্থানীয় ভাষায় ডিজিটাল সাক্ষরতা",
      desc: "ভোটার শিক্ষা, অধিকার সচেতনতা ও ভুয়া তথ্য শনাক্তকরণ প্রশিক্ষণ",
      stat: "৫০,০০০+ শিক্ষার্থী",
      items: [
        "ফেক নিউজ চিনবেন যেভাবে",
        "ডিজিটাল অধিকার ও দায়িত্ব",
        "ভোট সংক্রান্ত সচেতনতা",
      ],
      videos: [
        { title: "নতুন ভোটার হওয়ার নিয়ম", id: "0ZyIfEc5TDo" },
        { title: "ভোটদান প্রক্রিয়া (ওভারসিজ ভোটার সহ)", id: "SrzTTvbatWA" },
        { title: "ভুয়া খবর ও নকল ভোটার সচেতনতা", id: "3S1iYtEv_F0" },
      ],
    },
    en: {
      title: "Digital Literacy & Voting Education",
      desc: "Voter education, rights awareness & misinformation detection",
      stat: "50,000+ learners reached",
      items: [
        "Identify fake news",
        "Voting awareness",
        "Digital rights & responsibilities",
      ],
      videos: [
        { title: "How to Register as a Voter", id: "0ZyIfEc5TDo" },
        { title: "Overseas Voting Process", id: "SrzTTvbatWA" },
        { title: "Fake News Awareness", id: "3S1iYtEv_F0" },
      ],
    },
  };

  const t = content[language]; // Now uses the prop passed from Index.tsx

  const activeVideo =
    t.videos.find((v) => v.id === selectedVideoId) || t.videos[0];

  const changeVideo = (id: string) => {
    navigate(`/digital-literacy?video=${id}`, { replace: true });
  };

  const resetPage = () => {
    navigate("/digital-literacy", { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background px-4 py-10 max-w-6xl mx-auto">
      {/* 4. REMOVED Internal LanguageToggle. 
         The toggle in Index.tsx now controls this component via props. 
      */}

      {/* ✅ INFO CARD (CLICKABLE) */}
      <Card
        className="mb-8 cursor-pointer hover:border-primary transition"
        onClick={resetPage}
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            {t.title}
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

      {/* ✅ OTHER VIDEOS (CLICK = CHANGE QUERY ONLY) */}
      <div className="grid md:grid-cols-2 gap-6">
        {t.videos
          .filter((v) => v.id !== activeVideo.id)
          .map((video) => (
            <Card
              key={video.id}
              onClick={() => changeVideo(video.id)}
              className="cursor-pointer hover:border-primary transition"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Video className="h-4 w-4" />
                  {video.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative aspect-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.id}`}
                    title={video.title}
                    className="absolute inset-0 w-full h-full rounded-md pointer-events-none"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
      </div>
    </div>
  );
};

export default DigitalLiteracy;