import React, { useState, useCallback } from 'react';
import { analyzeCompetitorTitles, generateVideoIdeas } from '../services/geminiService';
import { AnalysisResponse } from '../types';
import ChevronRightIcon from './icons/ChevronRightIcon';
import ErrorMessage from './ErrorMessage';

interface IdeationStepProps {
  onComplete: (ideas: string[]) => void;
}

const PRESET_TITLES = `10 Coolest Gadgets You Can Buy On Amazon
AMAZING Inventions That Are On Another Level
7 New Inventions You Need To See
Top 10 Coolest Gadgets for Your Room
8 Gadgets That Will Make Your Life Easier
15 Mind-Blowing Inventions You Didn't Know Existed
New Gadgets You Must Have in 2024
Top 5 Smart Home Gadgets
AMAZING Tools That Are On Another Level
5 Kitchen Gadgets Put to the Test`;

const Spinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const IdeationStep: React.FC<IdeationStepProps> = ({ onComplete }) => {
  const [competitorTitles, setCompetitorTitles] = useState(PRESET_TITLES);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [ideas, setIdeas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!competitorTitles.trim()) {
      setError(new Error('Please enter some competitor titles.'));
      return;
    }
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    setIdeas([]);
    try {
      const analysisResult = await analyzeCompetitorTitles(competitorTitles);
      setAnalysis(analysisResult);
      const ideasResult = await generateVideoIdeas(analysisResult);
      setIdeas(ideasResult.videoIdeas);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred.'));
    } finally {
      setIsLoading(false);
    }
  }, [competitorTitles]);
  
  const handleNext = () => {
    if (ideas.length > 0) {
      onComplete(ideas);
    }
  };


  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-white">Step 2: Content Ideation</h2>
        <p className="text-gray-400 mt-2">Paste a list of your competitor's top video titles. We'll analyze them and generate fresh ideas.</p>
      </div>

      <div className="space-y-4">
        <label htmlFor="competitor-titles" className="block text-sm font-medium text-gray-300">
          Competitor Video Titles (one per line)
        </label>
        <textarea
          id="competitor-titles"
          rows={10}
          value={competitorTitles}
          onChange={(e) => setCompetitorTitles(e.target.value)}
          placeholder="e.g., 10 Coolest Gadgets You Can Buy..."
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono text-sm"
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-indigo-500/50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading && <Spinner />}
          {isLoading ? 'Generating...' : 'Analyze & Generate Ideas'}
        </button>
      </div>

      {error && <ErrorMessage message={error.message} error={error} />}

      {(analysis || ideas.length > 0) && (
        <div className="space-y-8 animate-fade-in">
          {analysis && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold">Top Title Templates</h3>
                <ul className="mt-4 list-disc list-inside space-y-2 text-gray-300">
                  {analysis.titleTemplates.map((template, i) => <li key={i}>{template}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Top Invention Categories</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {analysis.inventionCategories.map((category, i) => (
                    <span key={i} className="px-3 py-1 bg-purple-600/50 text-purple-200 text-sm font-medium rounded-full">
                      {category}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {ideas.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold">Generated Video Ideas</h3>
              <div className="mt-4 space-y-3 max-h-96 overflow-y-auto pr-2 rounded-lg bg-gray-900/50 p-4 border border-gray-700">
                {ideas.map((idea, i) => (
                  <div key={i} className="bg-gray-700 p-3 rounded-md">
                    <p className="text-gray-200">{idea}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="pt-4 border-t border-gray-700">
             <button
                onClick={handleNext}
                disabled={ideas.length === 0}
                className="w-full sm:w-auto ml-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500 disabled:bg-green-500/50 disabled:cursor-not-allowed transition-colors"
             >
                Next: Manage Workflow
                <ChevronRightIcon className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeationStep;