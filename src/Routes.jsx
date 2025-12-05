import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import EnhancedResumeReview from './pages/enhanced-resume-review';
import LandingPage from './pages/landing-page';
import FinalExportDashboard from './pages/final-export-dashboard';
import TemplateSelection from './pages/template-selection';
import AIEnhancementProcessing from './pages/ai-enhancement-processing';
import ResumeBuilderForm from './pages/resume-builder-form';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AIEnhancementProcessing />} />
        <Route path="/enhanced-resume-review" element={<EnhancedResumeReview />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/final-export-dashboard" element={<FinalExportDashboard />} />
        <Route path="/template-selection" element={<TemplateSelection />} />
        <Route path="/ai-enhancement-processing" element={<AIEnhancementProcessing />} />
        <Route path="/resume-builder-form" element={<ResumeBuilderForm />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
