
import React from 'react';
import { AppStep } from '../types';
import RobotIcon from './icons/RobotIcon';
import LightbulbIcon from './icons/LightbulbIcon';
import KanbanIcon from './icons/KanbanIcon';

interface StepIndicatorProps {
  currentStep: AppStep;
}

const steps: { id: AppStep; name: string; icon: React.FC<React.SVGProps<SVGSVGElement>> }[] = [
  { id: 'branding', name: 'Branding', icon: RobotIcon },
  { id: 'ideation', name: 'Ideation', icon: LightbulbIcon },
  { id: 'workflow', name: 'Workflow', icon: KanbanIcon },
];

const StepIndicator: React.FC<StepIndicatorProps> = ({ currentStep }) => {
  const currentStepIndex = steps.findIndex(step => step.id === currentStep);

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center justify-center">
        {steps.map((step, stepIdx) => (
          <li key={step.name} className={`relative ${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
            {stepIdx < currentStepIndex ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-indigo-600" />
                </div>
                <div
                  className="relative flex h-10 w-10 items-center justify-center bg-indigo-600 rounded-full"
                >
                  <step.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <span className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-sm font-medium text-gray-300">{step.name}</span>
              </>
            ) : stepIdx === currentStepIndex ? (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-700" />
                </div>
                <div
                  className="relative flex h-10 w-10 items-center justify-center bg-gray-800 border-2 border-indigo-500 rounded-full"
                  aria-current="step"
                >
                  <step.icon className="h-6 w-6 text-indigo-400" aria-hidden="true" />
                </div>
                 <span className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-sm font-medium text-indigo-400">{step.name}</span>
              </>
            ) : (
              <>
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-700" />
                </div>
                <div
                  className="group relative flex h-10 w-10 items-center justify-center bg-gray-800 border-2 border-gray-600 rounded-full"
                >
                  <step.icon className="h-6 w-6 text-gray-500" aria-hidden="true" />
                </div>
                 <span className="absolute top-12 left-1/2 -translate-x-1/2 text-center text-sm font-medium text-gray-500">{step.name}</span>
              </>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default StepIndicator;
