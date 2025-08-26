import React, { useEffect } from 'react';

interface NotificationProps {
  message: string;
  type: 'success' | 'error';
  onDismiss: () => void;
}

const Notification: React.FC<NotificationProps> = ({ message, type, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 5000); // Auto-dismiss after 5 seconds

    return () => clearTimeout(timer);
  }, [onDismiss]);

  const baseClasses = 'fixed top-5 right-5 w-auto max-w-sm p-4 rounded-lg shadow-lg text-sm font-medium z-50 animate-fade-in-right';
  const typeClasses = {
    success: 'bg-green-600/90 backdrop-blur-sm text-white border border-green-500',
    error: 'bg-red-600/90 backdrop-blur-sm text-white border border-red-500',
  };

  return (
    <div className={`${baseClasses} ${typeClasses[type]}`}>
      <div className="flex justify-between items-center">
        <span>{message}</span>
        <button onClick={onDismiss} className="ml-4 -mr-1 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-white">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Notification;
