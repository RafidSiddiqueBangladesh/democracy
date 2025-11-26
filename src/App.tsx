import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { LanguageProvider } from "@/context/LanguageContext";
import Index from "./pages/Index";
import Report from "./pages/Report";
import FactCheck from "./pages/FactCheck";
import Rankings from "./pages/Rankings";
import Learning from "./pages/Learning";
import Tenders from "./pages/Tenders";
import Volunteer from "./pages/Volunteer";
import NotFound from "./pages/NotFound";
import ActCheckingPage from "./pages/ActChecking";
import DigitalLiteracyPage from "./pages/DigitalLiteracyPage";
import VotingLiteracyPage from "./pages/VotingLiteracyPage";
import HelplinePage from "./pages/HelplinePage";
import {
  SecureCommPage,
  DigitalScamsPage,
  LocalizationPage,
  DisinformationPage,
  DataTransparencyPage,
  MediaAccountabilityPage,
  DigitalRightsPage,
} from "./pages/FeaturePages";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider>
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/report" element={<Report />} />
          <Route path="/fact-check" element={<FactCheck />} />
          <Route path="/rankings" element={<Rankings />} />
          <Route path="/learning" element={<Learning />} />
          <Route path="/tenders" element={<Tenders />} />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/act-checking" element={<ActCheckingPage />} />
          <Route path="/digital-literacy" element={<DigitalLiteracyPage />} />
          <Route path="/voting-literacy" element={<VotingLiteracyPage />} />
          <Route path="/secure-communication" element={<SecureCommPage />} />
          <Route path="/digital-scams" element={<DigitalScamsPage />} />
          <Route path="/localization" element={<LocalizationPage />} />
          <Route path="/disinformation" element={<DisinformationPage />} />
          <Route path="/data-transparency" element={<DataTransparencyPage />} />
          <Route path="/media-accountability" element={<MediaAccountabilityPage />} />
          <Route path="/digital-rights" element={<DigitalRightsPage />} />
          <Route path="/helpline" element={<HelplinePage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
    </LanguageProvider>
  </ThemeProvider>
);

export default App;
