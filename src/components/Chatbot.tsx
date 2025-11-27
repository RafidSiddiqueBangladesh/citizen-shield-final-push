import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
    MessageCircle,
    X,
    Send,
    Bot,
    User,
    Sparkles,
    FileText,
    Scale,
    AlertCircle,
} from "lucide-react";

interface Message {
    role: "user" | "bot";
    content: string;
    timestamp: Date;
    sources?: string[];
}

interface RAGChatbotProps {
    language: "bn" | "en";
}

const RAGChatbot = ({ language }: RAGChatbotProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            role: "bot",
            content: language === "bn"
                ? "নমস্কার! আমি আপনার AI-চালিত ডিজিটাল গণতন্ত্র সহায়ক। আমি আমাদের সম্পূর্ণ জ্ঞান ভান্ডার থেকে তথ্য সংগ্রহ করে আপনাকে সাহায্য করতে পারি। আমি কীভাবে সাহায্য করতে পারি?"
                : "Hello! I'm your AI-powered Digital Democracy Assistant. I can help you by retrieving information from our complete knowledge base. How can I help you today?",
            timestamp: new Date(),
        },
    ]);
    const [inputMessage, setInputMessage] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    const content = {
        bn: {
            chatWithUs: "AI সহায়ক",
            typePlaceholder: "আপনার প্রশ্ন টাইপ করুন...",
            send: "পাঠান",
            online: "অনলাইন",
            typing: "টাইপ করছে...",
            poweredBy: "AI দ্বারা চালিত",
            sources: "সূত্র:",
            quickReplies: [
                "দুর্নীতি কীভাবে রিপোর্ট করব?",
                "আমার ভোটার অধিকার কী?",
                "সত্য যাচাই করতে চাই",
                "আইনি সহায়তা প্রয়োজন",
            ],
            knowledgeBase: {
                "দুর্নীতি কীভাবে রিপোর্ট করব?": {
                    response: "আপনি তিনটি উপায়ে দুর্নীতি রিপোর্ট করতে পারেন:\n\n১. আমাদের রিপোর্ট পেজে গিয়ে অনলাইন ফর্ম পূরণ করুন (সম্পূর্ণ গোপনীয়)\n২. টোল-ফ্রি হটলাইন ১৬৯৯৯ এ কল করুন (২৪/৭ উপলব্ধ)\n৩. আমাদের মোবাইল অ্যাপ ব্যবহার করুন\n\nআপনার রিপোর্ট সম্পূর্ণ গোপনীয় থাকবে এবং আপনি একটি ট্র্যাকিং নম্বর পাবেন।",
                    sources: ["রিপোর্ট পেজ", "হেল্পলাইন সিস্টেম", "নিরাপত্তা নীতি"],
                },
                "আমার ভোটার অধিকার কী?": {
                    response: "বাংলাদেশে একজন ভোটার হিসেবে আপনার অধিকার:\n\n১. গোপন ভোট দেওয়ার অধিকার\n২. হয়রানি ছাড়া ভোট দেওয়ার অধিকার\n৩. প্রার্থী সম্পর্কে তথ্য জানার অধিকার\n৪. নির্বাচন পর্যবেক্ষণ করার অধিকার\n৫. অভিযোগ দায়ের করার অধিকার\n\nআরও বিস্তারিত জানতে আমাদের ভোটার শিক্ষা বিভাগ দেখুন।",
                    sources: ["নির্বাচন আইন ২০০৮", "ভোটার শিক্ষা কেন্দ্র"],
                },
                "সত্য যাচাই করতে চাই": {
                    response: "আমাদের ফ্যাক্ট-চেকিং সিস্টেম ব্যবহার করুন:\n\n১. ফ্যাক্ট-চেক পেজে যান\n২. দাবি বা নিউজ URL জমা দিন\n৩. আমাদের AI এবং মানব বিশেষজ্ঞরা যাচাই করবেন\n৪. ২৪-৪৮ ঘন্টার মধ্যে ফলাফল পাবেন\n\nআমরা ১,২৫০+ দাবি যাচাই করেছি ৯৫% নির্ভুলতার সাথে।",
                    sources: ["ফ্যাক্ট-চেক সিস্টেম", "যাচাইকরণ পদ্ধতি"],
                },
                "আইনি সহায়তা প্রয়োজন": {
                    response: "আমাদের বিনামূল্যে আইনি সহায়তা নেটওয়ার্ক:\n\n১. AI অধিকার ব্যাখ্যাকারী - তাৎক্ষণিক উত্তর\n২. আইনজীবী খুঁজুন - জেলা অনুযায়ী\n৩. জরুরি হটলাইন - ১৬৯৯৯\n৪. কেস ট্র্যাকিং সিস্টেম\n\n১,০০০+ মামলা সফলভাবে সমাধান করা হয়েছে।",
                    sources: ["আইনি সহায়তা নেটওয়ার্ক", "ডিজিটাল নিরাপত্তা আইন"],
                },
            },
        },
        en: {
            chatWithUs: "AI Assistant",
            typePlaceholder: "Type your question...",
            send: "Send",
            online: "Online",
            typing: "Typing...",
            poweredBy: "Powered by AI",
            sources: "Sources:",
            quickReplies: [
                "How to report corruption?",
                "What are my voter rights?",
                "Fact-check information",
                "Need legal help",
            ],
            knowledgeBase: {
                "How to report corruption?": {
                    response: "You can report corruption in three ways:\n\n1. Fill out the online form on our Report page (completely confidential)\n2. Call toll-free hotline 16999 (24/7 available)\n3. Use our mobile app\n\nYour report will remain completely confidential and you'll receive a tracking number.",
                    sources: ["Report Page", "Helpline System", "Privacy Policy"],
                },
                "What are my voter rights?": {
                    response: "As a voter in Bangladesh, your rights include:\n\n1. Right to secret ballot\n2. Right to vote without harassment\n3. Right to information about candidates\n4. Right to monitor elections\n5. Right to file complaints\n\nVisit our Voter Education section for more details.",
                    sources: ["Election Act 2008", "Voter Education Center"],
                },
                "Fact-check information": {
                    response: "Use our fact-checking system:\n\n1. Go to Fact-Check page\n2. Submit claim or news URL\n3. Our AI and human experts will verify\n4. Get results within 24-48 hours\n\nWe've verified 1,250+ claims with 95% accuracy.",
                    sources: ["Fact-Check System", "Verification Methodology"],
                },
                "Need legal help": {
                    response: "Our free legal support network:\n\n1. AI Rights Explainer - instant answers\n2. Find a Lawyer - by district\n3. Emergency Hotline - 16999\n4. Case Tracking System\n\n1,000+ cases successfully resolved.",
                    sources: ["Legal Support Network", "Digital Security Act"],
                },
            },
        },
    };

    const t = content[language];

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const simulateRAGResponse = async (userMessage: string): Promise<{ response: string; sources: string[] }> => {
        // Simulate RAG retrieval and generation
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Check knowledge base
        const knowledgeBase = t.knowledgeBase as Record<string, { response: string; sources: string[] }>;

        for (const [key, value] of Object.entries(knowledgeBase)) {
            if (userMessage.toLowerCase().includes(key.toLowerCase()) || key.toLowerCase().includes(userMessage.toLowerCase())) {
                return value;
            }
        }

        // Default response with simulated RAG
        return {
            response: language === "bn"
                ? `আপনার প্রশ্নের জন্য ধন্যবাদ। আমি আমাদের জ্ঞান ভান্ডার থেকে তথ্য সংগ্রহ করেছি। আরও নির্দিষ্ট সাহায্যের জন্য, আপনি আমাদের বিভিন্ন সেবা ব্যবহার করতে পারেন:\n\n• রিপোর্ট করুন - দুর্নীতি বা সমস্যা রিপোর্ট করতে\n• সত্য যাচাই - তথ্য যাচাই করতে\n• আইনি সহায়তা - আইনি পরামর্শের জন্য\n• হটলাইন ১৬৯৯৯ - জরুরি সাহায্যের জন্য`
                : `Thank you for your question. I've retrieved information from our knowledge base. For more specific help, you can use our various services:\n\n• Report - to report corruption or issues\n• Fact-Check - to verify information\n• Legal Support - for legal consultation\n• Hotline 16999 - for emergency help`,
            sources: ["Knowledge Base", "Service Directory", "Help Center"],
        };
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage = inputMessage;
        const newUserMessage: Message = {
            role: "user",
            content: userMessage,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, newUserMessage]);
        setInputMessage("");
        setIsTyping(true);

        try {
            const { response, sources } = await simulateRAGResponse(userMessage);

            const botMessage: Message = {
                role: "bot",
                content: response,
                timestamp: new Date(),
                sources,
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            const errorMessage: Message = {
                role: "bot",
                content: language === "bn"
                    ? "দুঃখিত, একটি ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
                    : "Sorry, an error occurred. Please try again.",
                timestamp: new Date(),
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleQuickReply = (reply: string) => {
        setInputMessage(reply);
        setTimeout(() => handleSendMessage(), 100);
    };

    if (!isOpen) {
        return (
            <Button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 rounded-full h-16 w-16 shadow-2xl hover:shadow-3xl transition-all bg-gradient-to-br from-primary to-secondary hover:scale-110"
                size="icon"
            >
                <div className="relative">
                    <MessageCircle className="h-7 w-7" />
                    <Sparkles className="h-4 w-4 absolute -top-1 -right-1 text-warning animate-pulse" />
                </div>
            </Button>
        );
    }

    return (
        <Card className="fixed bottom-6 right-6 z-50 w-96 h-[650px] shadow-2xl flex flex-col border-2">
            <CardHeader className="bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-t-lg pb-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center relative">
                            <Bot className="h-7 w-7" />
                            <Sparkles className="h-3 w-3 absolute -top-0.5 -right-0.5 text-warning animate-pulse" />
                        </div>
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                {t.chatWithUs}
                                <Badge className="bg-success/20 text-success border-success/50 text-xs">
                                    <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse mr-1"></div>
                                    {t.online}
                                </Badge>
                            </CardTitle>
                            <div className="text-xs opacity-90 flex items-center gap-1 mt-1">
                                <Sparkles className="h-3 w-3" />
                                {t.poweredBy}
                            </div>
                        </div>
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(false)}
                        className="text-primary-foreground hover:bg-primary-foreground/20"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>
            </CardHeader>

            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex gap-2 ${message.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                            {message.role === "bot" && (
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Bot className="h-5 w-5 text-primary" />
                                </div>
                            )}
                            <div className="flex flex-col max-w-[75%]">
                                <div
                                    className={`rounded-lg p-3 ${message.role === "user"
                                            ? "bg-primary text-primary-foreground"
                                            : "bg-muted"
                                        }`}
                                >
                                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                </div>
                                {message.sources && message.sources.length > 0 && (
                                    <div className="mt-2 flex flex-wrap gap-1">
                                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                                            <FileText className="h-3 w-3" />
                                            {t.sources}
                                        </span>
                                        {message.sources.map((source, i) => (
                                            <Badge key={i} variant="outline" className="text-xs">
                                                {source}
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                                <span className="text-xs text-muted-foreground mt-1">
                                    {message.timestamp.toLocaleTimeString(language === "bn" ? "bn-BD" : "en-US", {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </span>
                            </div>
                            {message.role === "user" && (
                                <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                    <User className="h-5 w-5 text-secondary" />
                                </div>
                            )}
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-2 justify-start">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Bot className="h-5 w-5 text-primary" />
                            </div>
                            <div className="bg-muted rounded-lg p-3">
                                <div className="flex gap-1">
                                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
                                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                                    <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0.4s" }}></div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick Replies */}
                    {messages.length === 1 && !isTyping && (
                        <div className="space-y-2">
                            <p className="text-xs text-muted-foreground text-center">
                                {language === "bn" ? "দ্রুত উত্তর:" : "Quick replies:"}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {t.quickReplies.map((reply, index) => (
                                    <Button
                                        key={index}
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleQuickReply(reply)}
                                        className="text-xs"
                                    >
                                        {reply}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            <div className="p-4 border-t bg-muted/30">
                <div className="flex gap-2">
                    <Input
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                        placeholder={t.typePlaceholder}
                        className="flex-1"
                        disabled={isTyping}
                    />
                    <Button onClick={handleSendMessage} size="icon" disabled={isTyping || !inputMessage.trim()}>
                        <Send className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default RAGChatbot;
