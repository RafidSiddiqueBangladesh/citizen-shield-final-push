import React, { useMemo, useState } from "react";
import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext.tsx";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

type Contractor = {
  id: string;
  name: string;
  service: string;
  rating: number;
  priceRange: "budget" | "mid" | "premium";
  areas: string[];
  verified: boolean;
  certs?: string[];
  warranty?: string;
  paymentMethods?: string[];
  completionRate?: number;
  responseTime?: string;
  portfolio?: string[];
  bio?: string;
};

const MOCK_CONTRACTORS: Contractor[] = [
  {
    id: "c1",
    name: "Ahsan Construction",
    service: "Builder",
    rating: 4.6,
    priceRange: "mid",
    areas: ["Dhaka", "Gazipur"],
    verified: true,
    certs: ["Trade License"],
    warranty: "6 months workmanship",
    paymentMethods: ["Cash", "Bkash", "Bank"],
    completionRate: 92,
    responseTime: "24h",
    portfolio: [],
    bio: "Residential and small commercial projects",
  },
  {
    id: "c2",
    name: "Green Interiors",
    service: "Interior Designer",
    rating: 4.9,
    priceRange: "premium",
    areas: ["Dhaka"],
    verified: true,
    certs: ["Diploma in Interior Design"],
    warranty: "1 year",
    paymentMethods: ["Card", "Bank"],
    completionRate: 98,
    responseTime: "12h",
    portfolio: [],
    bio: "High-end interior design with sustainable materials",
  },
  {
    id: "c3",
    name: "Rapid Plumbers",
    service: "Plumber",
    rating: 4.2,
    priceRange: "budget",
    areas: ["Chattogram", "Cox's Bazar"],
    verified: false,
    certs: [],
    warranty: "No formal warranty",
    paymentMethods: ["Cash"],
    completionRate: 85,
    responseTime: "6h",
    portfolio: [],
    bio: "Emergency plumbing and maintenance",
  },
  {
    id: "c4",
    name: "Sundar Builders",
    service: "Builder",
    rating: 4.7,
    priceRange: "premium",
    areas: ["Dhaka", "Sylhet"],
    verified: true,
    certs: ["Trade License", "ISO 9001"],
    warranty: "1 year workmanship",
    paymentMethods: ["Card", "Bank"],
    completionRate: 95,
    responseTime: "12h",
    portfolio: ["/portfolio/sundar-1.jpg"],
    bio: "Medium to large residential buildings with sustainable materials",
  },
  {
    id: "c5",
    name: "QuickFix Electricals",
    service: "Electrician",
    rating: 4.3,
    priceRange: "budget",
    areas: ["Dhaka", "Narayanganj"],
    verified: false,
    certs: [],
    warranty: "3 months",
    paymentMethods: ["Cash", "Bkash"],
    completionRate: 88,
    responseTime: "3h",
    portfolio: [],
    bio: "Residential and commercial electrical installations",
  },
  {
    id: "c6",
    name: "Eco Interiors",
    service: "Interior Designer",
    rating: 4.8,
    priceRange: "premium",
    areas: ["Chattogram", "Dhaka"],
    verified: true,
    certs: ["Diploma in Interior Design"],
    warranty: "1 year",
    paymentMethods: ["Card", "Bank"],
    completionRate: 99,
    responseTime: "8h",
    portfolio: ["/portfolio/eco-1.jpg"],
    bio: "Sustainable interior solutions for homes and offices",
  },
];

const PRICE_LABELS: Record<string, string> = {
  budget: "BDT 5000 - 25,000",
  mid: "BDT 25,000 - 150,000",
  premium: "BDT 150,000+",
};

const PrivateMarketplace: React.FC = () => {
  const { language, setLanguage } = useLanguage();
  const [filterService, setFilterService] = useState<string>("");
  const [filterPrice, setFilterPrice] = useState<string>("");
  const [compare, setCompare] = useState<string[]>([]);
  const [selectedEstimator, setSelectedEstimator] = useState<string>("");

  const contractors = useMemo(() => MOCK_CONTRACTORS, []);

  const filtered = contractors.filter((c) => {
    if (filterService && c.service !== filterService) return false;
    if (filterPrice && c.priceRange !== filterPrice) return false;
    return true;
  });

  function toggleCompare(id: string) {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((p) => p !== id);
      if (prev.length >= 3) return prev; // limit to 3
      return [...prev, id];
    });
  }

  const estimatorResult = useMemo(() => {
    if (!selectedEstimator) return null;
    // simple mocked estimator based on selection
    if (selectedEstimator === "painting") return { label: "Painting", range: PRICE_LABELS.budget };
    if (selectedEstimator === "interior") return { label: "Interior", range: PRICE_LABELS.premium };
    if (selectedEstimator === "plumbing") return { label: "Plumbing", range: PRICE_LABELS.budget };
    return null;
  }, [selectedEstimator]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation language={language} />
      <main className="max-w-7xl mx-auto py-12 px-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">
              {language === "bn" ? "প্রাইভেট নির্মাণ মার্কেটপ্লেস" : "Private Construction Marketplace"}
            </h1>
            <div className="text-sm text-muted-foreground">{MOCK_CONTRACTORS.length} {language === "bn" ? "কন্ট্রাক্টর" : "contractors"} • {compare.length} {language === "bn" ? "তুলনা নির্বাচিত" : "selected for compare"}</div>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant={language === "bn" ? "default" : "outline"} onClick={() => setLanguage("bn")}>বাংলা</Button>
            <Button size="sm" variant={language === "en" ? "default" : "outline"} onClick={() => setLanguage("en")}>English</Button>
          </div>
        </div>

        <p className="text-muted-foreground mb-6">
          {language === "bn"
            ? "বিল্ডিং কন্ট্রাক্টর, ডিজাইনার ও সার্ভিস প্রদানকারীদের তালিকা — সাবস্ক্রিপশন ও ফিচার্ড লিস্টিং সহ।"
            : "Directory of contractors and rated service providers — subscriptions and featured listings available."}
        </p>

        <section className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-1 space-y-4">
            <div className="p-4 border rounded">
              <h3 className="font-semibold">{language === "bn" ? "ফিল্টার" : "Filters"}</h3>
              <div className="mt-3 space-y-2">
                <label className="block text-sm">{language === "bn" ? "সেবা" : "Service"}</label>
                <select
                  value={filterService}
                  onChange={(e) => setFilterService(e.target.value)}
                  className="w-full p-2 border rounded"
                >
                  <option value="">{language === "bn" ? "সব" : "All"}</option>
                  <option value="Builder">Builder</option>
                  <option value="Interior Designer">Interior Designer</option>
                  <option value="Plumber">Plumber</option>
                </select>

                <label className="block text-sm">{language === "bn" ? "মূল্য" : "Price"}</label>
                <select
                  value={filterPrice}
                  onChange={(e) => setFilterPrice(e.target.value)}
                  className="w-full p-2 border rounded"
                >
                  <option value="">{language === "bn" ? "সব" : "All"}</option>
                  <option value="budget">{language === "bn" ? "বাজেট" : "Budget"}</option>
                  <option value="mid">Mid</option>
                  <option value="premium">Premium</option>
                </select>
              </div>
            </div>

            <div className="p-4 border rounded">
              <h3 className="font-semibold">{language === "bn" ? "কস্ট এসটিমেটর" : "Cost Estimator"}</h3>
              <div className="mt-3">
                <select
                  value={selectedEstimator}
                  onChange={(e) => setSelectedEstimator(e.target.value)}
                  className="w-full p-2 border rounded"
                >
                  <option value="">{language === "bn" ? "সিলেক্ট কাজ" : "Select work"}</option>
                  <option value="painting">{language === "bn" ? "রং করা" : "Painting"}</option>
                  <option value="interior">Interior</option>
                  <option value="plumbing">Plumbing</option>
                </select>
                {estimatorResult && (
                  <div className="mt-3 text-sm">
                    <div className="font-medium">{estimatorResult.label}</div>
                    <div className="text-muted-foreground">{estimatorResult.range}</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link to="/marketplace/contractors" className="p-4 border rounded hover:shadow-md">
                <div className="font-semibold">{language === "bn" ? "কন্ট্রাক্টর ডিরেক্টরি" : "Contractor Directory"}</div>
                <div className="text-sm text-muted-foreground">{language === "bn" ? "কন্ট্রাক্টর খুঁজুন ও যোগাযোগ করুন" : "Find and contact contractors"}</div>
              </Link>
              <Link to="/marketplace/estimator" className="p-4 border rounded hover:shadow-md">
                <div className="font-semibold">{language === "bn" ? "কস্ট এস্টিমেটর" : "Cost Estimator"}</div>
                <div className="text-sm text-muted-foreground">{language === "bn" ? "কাজ নির্বাচন করে খরচ দেখুন" : "Select work to get price range"}</div>
              </Link>
              <Link to="/marketplace/compare" className="p-4 border rounded hover:shadow-md">
                <div className="font-semibold">{language === "bn" ? "কন্ট্রাক্টর তুলনা" : "Compare Contractors"}</div>
                <div className="text-sm text-muted-foreground">{language === "bn" ? "৩ জন কন্ট্রাক্টর সাইড-বাই-সাইড তুলনা" : "Compare up to 3 contractors"}</div>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((c) => (
                <div key={c.id} className="p-4 border rounded">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-sm text-muted-foreground">{c.service} • {c.areas.join(", ")}</div>
                      <div className="mt-2 text-sm">{c.bio}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{c.rating} ⭐</div>
                      <div className="text-xs text-muted-foreground">{c.verified ? (language === "bn" ? "ভেরিফায়েড" : "Verified") : (language === "bn" ? "অ-ভেরিফায়েড" : "Unverified")}</div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-sm">{PRICE_LABELS[c.priceRange]}</div>
                    <div className="flex items-center gap-2">
                      <label className="text-sm">
                        <input type="checkbox" checked={compare.includes(c.id)} onChange={() => toggleCompare(c.id)} /> {language === "bn" ? "তুলনা" : "Compare"}
                      </label>
                      <a className="text-sm text-primary" href={`#/contractor/${c.id}`}>{language === "bn" ? "প্রোফাইল দেখুন" : "View profile"}</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {compare.length > 0 && (
              <div className="mt-6 p-4 border rounded bg-muted/5">
                <h3 className="font-semibold mb-2">{language === "bn" ? "তিনটি পর্যন্ত কন্ট্রাক্টর তুলনা" : "Compare up to 3 contractors"}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {compare.map((id) => {
                    const c = contractors.find((x) => x.id === id)!;
                    return (
                      <div key={id} className="p-3 border rounded">
                        <div className="font-medium">{c.name}</div>
                        <div className="text-sm text-muted-foreground">{c.service}</div>
                        <div className="mt-2 text-sm">{c.rating} ⭐ • {PRICE_LABELS[c.priceRange]}</div>
                        <div className="mt-2 text-xs text-muted-foreground">{c.certs?.join(", ")}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer language={language} />
    </div>
  );
};

export default PrivateMarketplace;
