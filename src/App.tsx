import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { LanguageProvider } from "./context/LanguageContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Index from "./pages/Index";
import Report from "./pages/Report";
import FactCheck from "./pages/FactCheck";
import Rankings from "./pages/Rankings";
import Learning from "./pages/Learning";
import Tenders from "./pages/Tenders";
import Volunteer from "./pages/Volunteer";
import LegalSupport from "./pages/LegalSupport";
import JournalismAnalyzer from "./pages/JournalismAnalyzer";
// NOTE: using clean copy to avoid a corrupted file in src/pages
import SocialMediaAnalyzer from "./pages/SocialMediaAnalyzer";
import PrivateMarketplace from "./pages/PrivateMarketplace";
import MarketplaceContractors from "./pages/marketplace/Contractors";
import MarketplaceEstimator from "./pages/marketplace/Estimator";
import MarketplaceCompare from "./pages/marketplace/Compare";
import FieldMonitor from "./pages/FieldMonitor";
import DistrictDetails from "./pages/DistrictDetails";
import EvidenceReviewer from "./pages/EvidenceReviewer";
import Translator from "./pages/Translator";
import Helplines from "./pages/Helplines";
import Disinformation from "./pages/Disinformation";
import ElectionData from "./pages/ElectionData";
import CyberCrime from "./pages/CyberCrime";
import NotFound from "./pages/NotFound";
import DigitalLiteracy from "./pages/DigitalLiteracy";
import VoterInformation from "./pages/VoterInformation";
import LocalizedAccess from "./pages/LocalizedAccess";



const queryClient = new QueryClient();

const App = () => (
  <AuthProvider>
    <LanguageProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/report" element={<ProtectedRoute><Report /></ProtectedRoute>} />
          <Route path="/fact-check" element={<FactCheck />} />
          <Route path="/rankings" element={<Rankings />} />
          <Route path="/district/:id" element={<DistrictDetails />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/tenders" element={<Tenders />} />
          <Route path="/volunteer" element={<ProtectedRoute><Volunteer /></ProtectedRoute>} />
          <Route path="/field-monitor" element={<FieldMonitor />} />
          <Route path="/evidence-reviewer" element={<EvidenceReviewer />} />
          <Route path="/translator" element={<Translator />} />
          <Route path="/helplines" element={<Helplines />} />
          <Route path="/disinformation" element={<Disinformation />} />
          <Route path="/election-data" element={<ElectionData />} />
          <Route path="/cyber-crime" element={<CyberCrime />} />
          <Route path="/legal-support" element={<LegalSupport />} />
          <Route path="/journalism-analyzer" element={<JournalismAnalyzer />} />
          <Route path="/social-media-analyzer" element={<SocialMediaAnalyzer />} />
          <Route path="/marketplace" element={<PrivateMarketplace />} />
          <Route path="/marketplace/contractors" element={<MarketplaceContractors />} />
          <Route path="/marketplace/estimator" element={<MarketplaceEstimator />} />
          <Route path="/marketplace/compare" element={<MarketplaceCompare />} />
           <Route path="/digital-literacy" element={<DigitalLiteracy />} />
           <Route path="/voter-information" element={<VoterInformation />} />
           <Route path="/localized-access" element={<LocalizedAccess />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
    </LanguageProvider>
  </AuthProvider>
);

export default App;
