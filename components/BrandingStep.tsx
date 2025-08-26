import React, { useState, useCallback } from 'react';
import { generateChannelBranding } from '../services/geminiService';
import { BrandingResponse } from '../types';
import ChevronRightIcon from './icons/ChevronRightIcon';
import ErrorMessage from './ErrorMessage';

interface BrandingStepProps {
  onComplete: (name: string, logoPrompt: string, thumbnailStylePrompt: string) => void;
}

const Spinner: React.FC = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);


const BrandingStep: React.FC<BrandingStepProps> = ({ onComplete }) => {
  const [niche, setNiche] = useState('Tech gadgets and new inventions');
  const [branding, setBranding] = useState<BrandingResponse | null>(null);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!niche) {
      setError(new Error('Please enter a niche.'));
      return;
    }
    setIsLoading(true);
    setError(null);
    setBranding(null);
    setSelectedName(null);
    try {
      const result = await generateChannelBranding(niche);
      setBranding(result);
      setSelectedName(result.names[0]);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An unknown error occurred.'));
    } finally {
      setIsLoading(false);
    }
  }, [niche]);

  const handleNext = () => {
    if (selectedName && branding) {
      onComplete(selectedName, branding.logoPrompt, branding.thumbnailStylePrompt);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-white">Step 1: Channel Branding</h2>
        <p className="text-gray-400 mt-2">Let's create a unique identity for your channel. Describe your niche, and we'll generate some ideas.</p>
      </div>

      <div className="space-y-4">
        <label htmlFor="niche" className="block text-sm font-medium text-gray-300">Channel Niche</label>
        <input
          type="text"
          id="niche"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          placeholder="e.g., Cool gadgets, DIY projects, AI tools"
          className="w-full bg-gray-700 border border-gray-600 rounded-md py-2 px-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full sm:w-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-indigo-500/50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading && <Spinner />}
          {isLoading ? 'Generating...' : 'Generate Ideas'}
        </button>
      </div>

      {error && <ErrorMessage message={error.message} error={error} />}

      {branding && (
        <div className="space-y-8 animate-fade-in">
          <div>
            <h3 className="text-xl font-semibold">Choose a Channel Name</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {branding.names.map((name) => (
                <button
                  key={name}
                  onClick={() => setSelectedName(name)}
                  className={`p-4 rounded-lg text-left transition-all duration-200 ${
                    selectedName === name
                      ? 'bg-indigo-600 ring-2 ring-indigo-400 shadow-lg'
                      : 'bg-gray-700 hover:bg-gray-600/50'
                  }`}
                >
                  <span className="font-medium">{name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold">AI Logo Prompt</h3>
            <div className="mt-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
              <p className="text-gray-300 font-mono text-sm">{branding.logoPrompt}</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">Use this prompt with an AI image generator like DALL·E or Midjourney.</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">AI Thumbnail Style Prompt</h3>
            <div className="mt-4 p-4 bg-gray-900 rounded-lg border border-gray-700">
              <p className="text-gray-300 font-mono text-sm">{branding.thumbnailStylePrompt}</p>
            </div>
            <p className="text-xs text-gray-500 mt-2">Use this as a template for all your video thumbnails to maintain a consistent style.</p>
          </div>

          <div className="pt-4 border-t border-gray-700">
             <button
                onClick={handleNext}
                disabled={!selectedName}
                className="w-full sm:w-auto ml-auto flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-green-500 disabled:bg-green-500/50 disabled:cursor-not-allowed transition-colors"
             >
                Next: Ideation
                <ChevronRightIcon className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandingStep;