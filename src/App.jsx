import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import LoadingScreen from './components/LoadingScreen';
import Dashboard from './components/Dashboard';
import EmptyState from './components/EmptyState';

import { fetchGithubProfileData } from './services/githubService';
import { processGithubData } from './utils/ranker';
import { generateProfileAnalysis } from './services/gemeniService';

export default function App() {
  const [viewState, setViewState] = useState('landing'); // landing | loading | dashboard | error
  const [loadingStage, setLoadingStage] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  
  const [profileSnapshot, setProfileSnapshot] = useState(null);
  const [calculatedMetrics, setCalculatedMetrics] = useState(null);
  const [aiAnalysisPayload, setAiAnalysisPayload] = useState(null);

  const executePipelineSequence = async (username) => {
    try {
      setViewState('loading');
      setLoadingStage(0);

      // Stage 1: Call Github profile infrastructure endpoint
      const githubRawData = await fetchGithubProfileData(username);
      setProfileSnapshot(githubRawData.profile);
      
      setLoadingStage(1);
      // Stage 2: Repository payload tracking analysis
      setLoadingStage(2);
      const metrics = processGithubData(githubRawData.profile, githubRawData.repos);
      setCalculatedMetrics(metrics);

      setLoadingStage(3);
      // Stage 3 & 4: Deliver structured metric payloads to evaluation synthesis engine
      const analysisJson = await generateProfileAnalysis(githubRawData.profile, metrics);
      setAiAnalysisPayload(analysisJson);

      setLoadingStage(4);
      // Let visual stage complete naturally
      setTimeout(() => {
        setViewState('dashboard');
      }, 600);

    } catch (err) {
      console.error("Pipeline Execution Framework Failure Exception Context:", err);
      setErrorMessage(err.message || "An unclassified telemetry extraction error occurred during process generation.");
      setViewState('error');
    }
  };

  const handleResetParameters = () => {
    setProfileSnapshot(null);
    setCalculatedMetrics(null);
    setAiAnalysisPayload(null);
    setViewState('landing');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-zinc-950 font-sans selection:bg-zinc-800 selection:text-zinc-100">
      <Navbar onReset={handleResetParameters} />
      
      <main className="flex-grow">
        {viewState === 'landing' && (
          <LandingPage onAnalyze={executePipelineSequence} isLoading={false} />
        )}
        
        {viewState === 'loading' && (
          <LoadingScreen currentStageIndex={loadingStage} />
        )}
        
        {viewState === 'dashboard' && (
          <Dashboard 
            profile={profileSnapshot} 
            metrics={calculatedMetrics} 
            analysis={aiAnalysisPayload} 
            onBack={handleResetParameters}
          />
        )}
        
        {viewState === 'error' && (
          <EmptyState message={errorMessage} onRetry={handleResetParameters} />
        )}
      </main>

      <Footer />
    </div>
  );
}