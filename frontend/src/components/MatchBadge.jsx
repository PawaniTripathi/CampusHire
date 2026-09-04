const MatchBadge = ({ matchPercent, reason, showReason = false }) => {
  let colorClass = "bg-gray-100 text-gray-800 border-gray-200"; // default below 50
  
  if (matchPercent >= 80) {
    colorClass = "bg-green-100 text-green-800 border-green-200";
  } else if (matchPercent >= 50) {
    colorClass = "bg-yellow-100 text-yellow-800 border-yellow-200";
  } else {
    colorClass = "bg-red-100 text-red-800 border-red-200";
  }

  return (
    <div className="group relative inline-flex flex-col">
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${colorClass} cursor-help`}>
        {matchPercent}% Match
      </span>
      {/* Tooltip for reason on hover (used in JobCard) or show inline (used in JobDetails) */}
      {showReason ? (
        <p className="text-xs text-gray-500 mt-1">{reason}</p>
      ) : (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-48 p-2 bg-gray-900 text-white text-xs rounded shadow-lg z-10 text-center">
          {reason}
          {/* Tooltip Arrow */}
          <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
        </div>
      )}
    </div>
  );
};

export default MatchBadge;
