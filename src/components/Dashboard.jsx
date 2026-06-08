import { Star, GitFork, ExternalLink, Activity, Code, User, FileText } from 'lucide-react';
import LanguagePieChart from '../charts/LanguagePieChart';
import RepoStarsBarChart from '../charts/RepoStarsBarChart';
import TimelineLineChart from '../charts/TimelineLineChart';

export default function Dashboard({ profile, metrics, analysis, onBack }) {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      {/* Dashboard Subheader Controls */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
        <button 
          onClick={onBack}
          className="text-xs text-zinc-400 hover:text-white border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 rounded transition cursor-pointer"
        >
          ← New Analysis
        </button>
        <div className="text-xs text-zinc-500">
          Report Generated: {new Date().toISOString().split('T')[0]}
        </div>
      </div>

      {/* Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Profile Panel */}
        <div className="lg:col-span-1 space-y-6 border border-zinc-800 bg-zinc-900/30 p-5 rounded-lg">
          <div className="flex items-center space-x-3 lg:flex-col lg:space-x-0 lg:space-y-3 lg:items-start">
            <img 
              src={profile.avatar} 
              alt={profile.name} 
              className="w-12 h-12 lg:w-16 lg:h-16 rounded border border-zinc-800 object-cover"
            />
            <div>
              <h2 className="text-base font-medium text-zinc-100">{profile.name}</h2>
              <p className="text-xs text-zinc-500">@{profile.username}</p>
            </div>
          </div>
          
          <p className="text-xs text-zinc-400 leading-relaxed border-t border-zinc-800 pt-4">
            {profile.bio}
          </p>

          <div className="space-y-1.5 text-xs text-zinc-500 border-t border-zinc-800 pt-4">
            <div>Location: <span className="text-zinc-300">{profile.location}</span></div>
            <div>Network: <span className="text-zinc-300">{profile.followers} followers · {profile.following} following</span></div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center border-t border-zinc-800 pt-4">
            <div className="bg-zinc-900/40 p-2 rounded border border-zinc-800">
              <div className="text-base font-semibold text-zinc-200">{metrics.totalStars}</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Stars</div>
            </div>
            <div className="bg-zinc-900/40 p-2 rounded border border-zinc-800">
              <div className="text-base font-semibold text-zinc-200">{profile.publicReposCount}</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Repos</div>
            </div>
          </div>
        </div>

        {/* Core Analysis Summary Space */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Executive Summary */}
          <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-2">
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Profile Overview</h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {analysis.executiveSummary}
            </p>
          </div>

          {/* Quick Metrics Splits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-zinc-800 bg-zinc-900/20 p-5 rounded-lg space-y-1.5">
              <div className="flex items-center space-x-2 text-zinc-400">
                <Code className="h-3.5 w-3.5" />
                <h4 className="text-xs font-medium uppercase tracking-wider">Primary Engineering Focus</h4>
              </div>
              <div className="text-base font-semibold text-zinc-200">{analysis.engineeringFocus?.focus}</div>
              <p className="text-xs text-zinc-400 leading-relaxed">{analysis.engineeringFocus?.reasoning}</p>
            </div>

            <div className="border border-zinc-800 bg-zinc-900/20 p-5 rounded-lg space-y-1.5">
              <div className="flex items-center space-x-2 text-zinc-400">
                <Activity className="h-3.5 w-3.5" />
                <h4 className="text-xs font-medium uppercase tracking-wider">Estimated Experience Level</h4>
              </div>
              <div className="text-base font-semibold text-zinc-200">{analysis.experienceLevel?.level}</div>
              <p className="text-xs text-zinc-400 leading-relaxed">{analysis.experienceLevel?.evidence}</p>
            </div>
          </div>

          {/* Observed Core Strengths */}
          <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Technical Observations</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-zinc-300">
              {analysis.strengths?.map((strength, i) => (
                <li key={i} className="bg-zinc-900/60 p-3 rounded border border-zinc-800/80 flex items-start">
                  <span className="text-zinc-600 mr-2">—</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Charts Container */}
          <div className="space-y-2">
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-500">Activity Data Charts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="border border-zinc-800 bg-zinc-900/20 p-4 rounded-lg">
                <h5 className="text-[11px] text-zinc-400 mb-4 border-b border-zinc-800 pb-2">Language Matrix</h5>
                <LanguagePieChart data={metrics.languageDistribution} />
              </div>
              <div className="border border-zinc-800 bg-zinc-900/20 p-4 rounded-lg">
                <h5 className="text-[11px] text-zinc-400 mb-4 border-b border-zinc-800 pb-2">Top Repositories by Stars</h5>
                <RepoStarsBarChart data={metrics.topRepositories} />
              </div>
              <div className="border border-zinc-800 bg-zinc-900/20 p-4 rounded-lg">
                <h5 className="text-[11px] text-zinc-400 mb-4 border-b border-zinc-800 pb-2">Repository Timeline Velocity</h5>
                <TimelineLineChart data={metrics.rawTimeline} />
              </div>
            </div>
          </div>

          {/* Stack Summary */}
          <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-2">
            <h4 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Technology & Core Patterns</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {analysis.technologyAnalysis}
            </p>
          </div>

          {/* Repository Breakdown Cards */}
          <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-3">
            <h4 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Repository Insights</h4>
            <div className="space-y-2">
              {metrics.topRepositories.map((repo, idx) => {
                const aiInsight = analysis.repositoryInsights?.find(insight => insight.name.toLowerCase() === repo.name.toLowerCase()) || analysis.repositoryInsights?.[idx];
                return (
                  <div key={idx} className="border border-zinc-800 rounded p-4 bg-zinc-900/40 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="text-xs font-medium text-zinc-200 flex items-center space-x-2">
                        <span className="font-mono">{repo.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-500 border border-zinc-700">{repo.language}</span>
                      </div>
                      <div className="flex items-center space-x-3 text-xs text-zinc-500">
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3" />
                          <span>{repo.stars}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <GitFork className="h-3 w-3" />
                          <span>{repo.forks}</span>
                        </div>
                        <a href={repo.url} target="_blank" rel="noreferrer" className="hover:text-white">
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    {aiInsight && (
                      <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                        {aiInsight.reason}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Perspectives and Questions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-3">
              <div className="flex items-center space-x-2 border-b border-zinc-800 pb-2 text-zinc-400">
                <User className="h-3.5 w-3.5" />
                <h4 className="text-xs font-medium uppercase tracking-wider">Recruiter Assessment Matrix</h4>
              </div>
              <ul className="space-y-2 text-xs text-zinc-400">
                {analysis.recruiterPerspective?.map((p, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-zinc-600 mr-2">—</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-3">
              <div className="flex items-center space-x-2 border-b border-zinc-800 pb-2 text-zinc-400">
                <FileText className="h-3.5 w-3.5" />
                <h4 className="text-xs font-medium uppercase tracking-wider">Technical Interview Prompts</h4>
              </div>
              <ul className="space-y-2 text-xs text-zinc-400">
                {analysis.interviewQuestions?.map((q, i) => (
                  <li key={i} className="bg-zinc-900/50 p-2 rounded border border-zinc-800/60">
                    <span className="text-zinc-500 mr-1">{i+1}.</span> {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Growth Gaps */}
          <div className="border border-zinc-800 bg-zinc-900/20 p-6 rounded-lg space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-zinc-400">Identified Expansion Opportunities</h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              {analysis.growthOpportunities?.map((opp, i) => (
                <li key={i} className="flex items-center space-x-2 bg-zinc-900/40 p-2 rounded border border-zinc-800">
                  <span className="h-1 w-1 rounded-full bg-zinc-600"></span>
                  <span>{opp}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}