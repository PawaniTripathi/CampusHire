import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MapPin, Clock, Bookmark, BookmarkCheck, Building2, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getMatchScore } from "../api/matchApi";
import MatchBadge from "./MatchBadge";

// Accent color cycles by job type — left border + type badge
const TYPE_STYLES = {
  "full-time":  { borderColor: "#6366f1", badgeBg: "#eef2ff", badgeText: "#3730a3", label: "Full Time" },
  "part-time":  { borderColor: "#f59e0b", badgeBg: "#fffbeb", badgeText: "#92400e", label: "Part Time" },
  internship:   { borderColor: "#10b981", badgeBg: "#ecfdf5", badgeText: "#065f46", label: "Internship" },
};

const JobCard = ({ job, onToggleSave, isSaved, showSaveButton = true }) => {
  const { user, token } = useAuth();
  const [matchScore, setMatchScore] = useState(null);

  useEffect(() => {
    if (user?.role === "student" && token) {
      const fetchScore = async () => {
        try {
          const score = await getMatchScore(token, user.skills || [], job.requirements || []);
          setMatchScore(score);
        } catch (err) {
          console.error("Failed to fetch match score:", err);
        }
      };
      fetchScore();
    }
  }, [user, token, job.requirements]);

  const typeStyle = TYPE_STYLES[job.type] || {
    borderColor: "#94a3b8",
    badgeBg: "#f1f5f9",
    badgeText: "#475569",
    label: job.type,
  };

  return (
    <div
      className="job-card group"
      style={{ borderLeftColor: typeStyle.borderColor }}
    >
      <div className="p-6">
        {/* Header: Title + Save button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <Link
              to={`/jobs/${job._id}`}
              className="text-base font-bold text-slate-800 group-hover:text-primary-600 transition-colors line-clamp-1 tracking-tight"
            >
              {job.title}
            </Link>

            {/* Company */}
            <div className="flex items-center gap-1.5 mt-1.5 text-sm text-slate-400">
              <Building2 size={13} />
              <span>{job.postedBy?.company || job.postedBy?.name || "Unknown"}</span>
            </div>
          </div>

          {/* Save/Bookmark button */}
          {showSaveButton && onToggleSave && (
            <button
              onClick={(e) => {
                e.preventDefault();
                onToggleSave(job._id);
              }}
              className={`p-2 rounded-lg transition-all duration-200 flex-shrink-0 ${
                isSaved
                  ? "text-amber-500 bg-amber-50 hover:bg-amber-100"
                  : "text-slate-300 hover:text-amber-500 hover:bg-amber-50"
              }`}
              title={isSaved ? "Unsave job" : "Save job"}
            >
              {isSaved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
            </button>
          )}
        </div>

        {/* Description preview */}
        <p className="mt-3 text-sm text-slate-500 line-clamp-2 leading-relaxed">
          {job.description}
        </p>

        {/* Meta: Type badge + Location */}
        <div className="flex flex-wrap items-center gap-2.5 mt-4">
          {matchScore && (
            <MatchBadge matchPercent={matchScore.matchPercent} reason={matchScore.reason} />
          )}

          <span
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
            style={{ backgroundColor: typeStyle.badgeBg, color: typeStyle.badgeText }}
          >
            <Clock size={11} />
            {typeStyle.label}
          </span>

          <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-medium">
            <MapPin size={11} />
            {job.location}
          </span>
        </div>

        {/* Skills tags */}
        {job.requirements && job.requirements.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3.5">
            {job.requirements.slice(0, 4).map((skill, index) => (
              <span
                key={index}
                className="px-2.5 py-0.5 text-xs font-medium rounded-md"
                style={{
                  backgroundColor: "#eef2ff",
                  color: "#4338ca",
                  border: "1px solid #e0e7ff",
                }}
              >
                {skill}
              </span>
            ))}
            {job.requirements.length > 4 && (
              <span className="px-2 py-0.5 text-xs text-slate-400">
                +{job.requirements.length - 4}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div
        className="px-6 py-3.5 flex items-center justify-between"
        style={{
          borderTop: "1px solid rgba(30,27,75,0.06)",
          backgroundColor: "rgba(248,250,252,0.5)",
        }}
      >
        <Link
          to={`/jobs/${job._id}`}
          className="arrow-link"
          style={{ color: typeStyle.borderColor }}
        >
          View Details <ArrowRight size={13} />
        </Link>
        <span className="text-xs text-slate-400">
          {job.type === "internship" ? "🎓 Internship" : job.type === "full-time" ? "💼 Full Time" : "⏰ Part Time"}
        </span>
      </div>
    </div>
  );
};

export default JobCard;
