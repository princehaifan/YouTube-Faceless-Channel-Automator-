import React from 'react';

interface ErrorMessageProps {
  message: string;
  error?: Error;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, error }) => {
  const handleReportError = () => {
    const subject = encodeURIComponent("YouTube Automator App Error Report");
    const body = encodeURIComponent(`
Hello, I encountered an error in the application.

Error Message: ${message}

--- Technical Details ---
Timestamp: ${new Date().toISOString()}
Stack Trace:
${error?.stack || 'Not available'}
-----------------------
    `);
    window.location.href = `mailto:support@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md relative" role="alert">
      <strong className="font-bold">Error: </strong>
      <span className="block sm:inline">{message}</span>
      <div className="mt-2">
        <button
          onClick={handleReportError}
          className="text-xs font-semibold text-red-200 hover:text-white underline"
        >
          Report this error
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
