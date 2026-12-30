import "./App.css";
import "./App.scss";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import HomePage from "./pages/HomePage";
import ModelsPage from "./pages/ModelsPage";
import KnowMorePage from "./pages/KnowMorePage";
import ContributorsPage from "./pages/ContributorsPage";
import ChangelogPage from "./pages/ChangelogPage";
import ResultsPage from "./pages/ResultsPage";
import FlanoraV1Page from "./pages/FlanoraV1Page";
import DallEPage from "./pages/DallEPage";
import FeaturesPage from "./pages/FeaturesPage";
import AboutPage from "./pages/AboutPage";
import ResearchPage from "./pages/ResearchPage";
import PoliciesPage from "./pages/PoliciesPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";
import SurveyPaper2025 from "./pages/SurveyPaper2025";
import ResearchCategoryPage from "./pages/ResearchCategoryPage";
import ShowcaseFlanoraV1 from "./pages/ShowcaseFlanoraV1";
import ShowcaseFlanoraV2 from "./pages/ShowcaseFlanoraV2";
import DownloadPage from "./pages/DownloadPage";
import MarketingLayout from "./components/MarketingLayout";
import LoadingScreen from "./components/LoadingScreen";
import PageTransition from "./components/PageTransition";
import { AuthProvider } from "./context/AuthProvider";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import DonatePage from "./pages/DonatePage";
import TechnicalReportsPage from "./pages/TechnicalReportsPage";
import UnsubscribePage from "./pages/UnsubscribePage";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <PageTransition>
      <Routes location={location}>
        <Route element={<MarketingLayout />}>
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/models" element={<ModelsPage />} />
          <Route path="/models/flanora-v1" element={<FlanoraV1Page />} />
          <Route path="/models/flanora-v2" element={<DallEPage />} />
          <Route path="/models/flanora-v2.1" element={<DallEPage preview />} />
          <Route path="/models/flanora-v3" element={<Navigate to="/models" replace />} />
          <Route path="/team" element={<ContributorsPage />} />
          <Route path="/changelog" element={<ChangelogPage />} />
          <Route path="/showcase" element={<ResultsPage />} />
          <Route path="/showcase/flanora-v1" element={<ShowcaseFlanoraV1 />} />
          <Route path="/showcase/flanora-v2" element={<ShowcaseFlanoraV2 />} />
          <Route path="/showcase/flanora-v2.1" element={<ShowcaseFlanoraV2 preview />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/research/publications" element={<ResearchCategoryPage />} />
          <Route path="/research/articles" element={<ResearchCategoryPage />} />
          <Route path="/research/technical-reports" element={<TechnicalReportsPage />} />
          <Route path="/research/resources" element={<ResearchCategoryPage />} />
          <Route path="/research/resources/presentations" element={<ResearchCategoryPage />} />
          <Route path="/research/resources/datasets" element={<ResearchCategoryPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/policies/:policy" element={<PoliciesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/unsubscribe" element={<UnsubscribePage />} />
        </Route>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route path="/research/publications/survey-paper-2025" element={<SurveyPaper2025 />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageTransition>
  );
}

import ScrollToTop from "./components/ScrollToTop";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  // Once the entrance transition has visibly finished, we drop the
  // scale/opacity utility classes entirely. Tailwind's scale-100 still
  // resolves to `transform: scale(1)`, and ANY non-"none" transform on an
  // ancestor changes how descendant `position: fixed` elements (and GSAP
  // ScrollTrigger pins, which rely on fixed positioning under the hood)
  // are positioned — they end up relative to this element instead of the
  // viewport. Leaving scale-100 applied forever was silently breaking the
  // fixed navbar and pinned scroll sections further down the app.
  const [transitionDone, setTransitionDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        setShowContent(true);
        // Matches the 700ms transition duration below, plus a small buffer.
        setTimeout(() => setTransitionDone(true), 750);
      }, 100);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const transitionClasses = transitionDone
    ? ""
    : `transition-all duration-700 ease-out ${
        showContent ? "opacity-100 scale-100" : "opacity-0 scale-95"
      }`;

  return (
    <div className={`app-container ${transitionClasses}`}>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <AnimatedRoutes />
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;