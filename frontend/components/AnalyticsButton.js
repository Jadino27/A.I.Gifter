// components/AnalyticsButton.js

const AnalyticsButton = ({ onRunAnalytics }) => {
    return (
      <button
        onClick={onRunAnalytics}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Run Analytics
      </button>
    );
  };
  
  export default AnalyticsButton;
  