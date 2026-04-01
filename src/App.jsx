import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import AnalyzerWorkspace from "./components/analyzer/AnalyzerWorkspace";
import ResultDashboard from "./components/dashboard/ResultDashboard";
import CTASection from "./components/sections/CTASection";
import { getAnalysis, getArticlePreview } from "./lib/mockApi";
import { initialAnalysisState } from "./data/mockData";

const defaultError = {
  type: "",
  message: "",
};

function App() {
  const [urlInput, setUrlInput] = useState("");
  const [textInput, setTextInput] = useState("");
  const [articlePreview, setArticlePreview] = useState(null);
  const [analysis, setAnalysis] = useState(initialAnalysisState);
  const [loadingPreview, setLoadingPreview] = useState(false);
  const [loadingAnalysis, setLoadingAnalysis] = useState(false);
  const [error, setError] = useState(defaultError);

  const resetError = () => setError(defaultError);

  const handlePreviewFetch = async () => {
    if (!urlInput.trim()) {
      setError({
        type: "preview",
        message: "Paste a news article URL to load a rich preview.",
      });
      return;
    }

    try {
      resetError();
      setLoadingPreview(true);
      const preview = await getArticlePreview(urlInput);
      setArticlePreview(preview);
    } catch (err) {
      setArticlePreview(null);
      setError({
        type: "preview",
        message: err.message || "We could not fetch that article preview.",
      });
    } finally {
      setLoadingPreview(false);
    }
  };

  const handleAnalyze = async (mode) => {
    if (mode === "url" && !articlePreview) {
      setError({
        type: "analysis",
        message: "Load an article preview first, then run the detector.",
      });
      return;
    }

    if (mode === "text" && !textInput.trim()) {
      setError({
        type: "analysis",
        message: "Enter a claim, post, or text snippet to analyze.",
      });
      return;
    }

    try {
      resetError();
      setLoadingAnalysis(true);
      const payload = await getAnalysis({
        mode,
        url: urlInput,
        preview: articlePreview,
        text: textInput,
      });
      setAnalysis(payload);
    } catch (err) {
      setError({
        type: "analysis",
        message: err.message || "The analysis service is temporarily unavailable.",
      });
    } finally {
      setLoadingAnalysis(false);
    }
  };

  return (
    <div className="min-h-screen text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <AnalyzerWorkspace
          articlePreview={articlePreview}
          error={error}
          loadingAnalysis={loadingAnalysis}
          loadingPreview={loadingPreview}
          onAnalyze={handleAnalyze}
          onFetchPreview={handlePreviewFetch}
          setTextInput={setTextInput}
          setUrlInput={setUrlInput}
          textInput={textInput}
          urlInput={urlInput}
        />
        <section id="dashboard" className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={analysis.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4 }}
              >
                <ResultDashboard analysis={analysis} loading={loadingAnalysis} />
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
