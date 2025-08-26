import React, { useState } from 'react';
import { AppStep, Task } from './types';
import BrandingStep from './components/BrandingStep';
import IdeationStep from './components/IdeationStep';
import WorkflowStep from './components/WorkflowStep';
import StepIndicator from './components/StepIndicator';
import Notification from './components/Notification';

interface NotificationState {
  message: string;
  type: 'success' | 'error';
}

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>('branding');
  const [channelBranding, setChannelBranding] = useState<{ name: string; logoPrompt: string; thumbnailStylePrompt: string; } | null>(null);
  const [videoIdeas, setVideoIdeas] = useState<Task[]>([]);
  const [notification, setNotification] = useState<NotificationState | null>(null);

  const handleBrandingComplete = (name: string, logoPrompt: string, thumbnailStylePrompt: string) => {
    setChannelBranding({ name, logoPrompt, thumbnailStylePrompt });
    setCurrentStep('ideation');
  };

  const handleIdeationComplete = (ideas: string[]) => {
    const initialTasks: Task[] = ideas.map((title, index) => ({
      id: `task-${index + 1}`,
      title,
      status: 'Idea',
    }));
    setVideoIdeas(initialTasks);
    setCurrentStep('workflow');
  };
  
  const handleBackToIdeation = () => {
    setCurrentStep('ideation');
  }

  const saveProgress = () => {
    try {
      if (!channelBranding && videoIdeas.length === 0) {
        setNotification({ message: 'Nothing to save yet.', type: 'error' });
        return;
      }
      const progress = {
        channelBranding,
        videoIdeas,
      };
      localStorage.setItem('youtubeChannelProgress', JSON.stringify(progress));
      setNotification({ message: 'Progress saved!', type: 'success' });
    } catch (error) {
      console.error("Failed to save progress:", error);
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
      setNotification({ message: `Failed to save progress: ${errorMessage}`, type: 'error' });
    }
  };

  const loadProgress = () => {
    const savedProgress = localStorage.getItem('youtubeChannelProgress');
    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress);
        const { channelBranding: savedBranding, videoIdeas: savedIdeas } = progress;
        
        if (!savedBranding && (!savedIdeas || savedIdeas.length === 0)) {
           setNotification({ message: 'Saved data is empty.', type: 'error' });
           return;
        }

        if (savedBranding) {
          setChannelBranding(savedBranding);
        }
        if (savedIdeas && Array.isArray(savedIdeas)) {
          setVideoIdeas(savedIdeas);
        }

        if (savedIdeas && savedIdeas.length > 0) {
          setCurrentStep('workflow');
        } else if (savedBranding) {
          setCurrentStep('ideation');
        } else {
          setCurrentStep('branding');
        }
        setNotification({ message: 'Progress loaded successfully!', type: 'success' });
      } catch (error) {
        console.error("Failed to load progress:", error);
        setNotification({ message: 'Failed to load progress. Saved data might be corrupted.', type: 'error' });
        localStorage.removeItem('youtubeChannelProgress');
      }
    } else {
      setNotification({ message: 'No saved progress found.', type: 'error' });
    }
  };


  const renderStep = () => {
    switch (currentStep) {
      case 'branding':
        return <BrandingStep onComplete={handleBrandingComplete} />;
      case 'ideation':
        return <IdeationStep onComplete={handleIdeationComplete} />;
      case 'workflow':
        return <WorkflowStep initialTasks={videoIdeas} onBack={handleBackToIdeation} />;
      default:
        return <BrandingStep onComplete={handleBrandingComplete} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {notification && (
        <Notification
          message={notification.message}
          type={notification.type}
          onDismiss={() => setNotification(null)}
        />
      )}
      <header className="py-6 px-8 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center flex-wrap">
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
              YouTube Faceless Channel Automator
            </h1>
            <p className="text-gray-400 mt-1">Your AI-powered copilot for YouTube success.</p>
          </div>
          <div className="flex space-x-2 mt-4 sm:mt-0">
            <button
              onClick={saveProgress}
              className="px-4 py-2 text-sm font-medium text-gray-200 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
            >
              Save Progress
            </button>
            <button
              onClick={loadProgress}
              className="px-4 py-2 text-sm font-medium text-gray-200 bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
            >
              Load Progress
            </button>
          </div>
        </div>
      </header>
      
      <main className="py-10 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <StepIndicator currentStep={currentStep} />
          <div className="mt-8 bg-gray-800/50 rounded-xl shadow-2xl shadow-gray-900/50 p-6 sm:p-8 border border-gray-700">
            {renderStep()}
          </div>
        </div>
      </main>
      
      <footer className="text-center py-6 text-gray-500 text-sm">
        <p>Built with React, Tailwind CSS, and the Gemini API.</p>
      </footer>
    </div>
  );
};

export default App;