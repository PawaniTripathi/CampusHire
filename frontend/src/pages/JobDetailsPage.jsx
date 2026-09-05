import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchJobById } from "../api/jobsApi";
import { applyToJob } from "../api/applicationsApi";
import { toggleSaveJob, checkIfSaved } from "../api/savedJobsApi";
import { getMatchScore } from "../api/matchApi";
import StatusBadge from "../components/StatusBadge";
import MatchBadge from "../components/MatchBadge";
import {
  MapPin,
  Clock,
  Building2,
  Mail,
  Bookmark,
  BookmarkCheck,
  Send,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  Sparkles
} from "lucide-react";

const JobDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [applied, setApplied] = useState(false);
  const [applyLoading, setApplyLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [matchScore, setMatchScore] = useState(null);

  // Fetch job details
  useEffect(() => {
    const loadJob = async () => {
      try {
        const data = await fetchJobById(id);
        setJob(data);
      } catch (err) {
        console.error("Failed to load job:", err);
        setMessage({ type: "error", text: "Failed to load job details" });
      } finally {
        setLoading(false);
      }
    };
    loadJob();
  }, [id]);

  // Fetch AI Match Score
  useEffect(() => {
    if (job && user?.role === "student" && token) {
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
  }, [job, user, token]);

  // Check if this job is saved (for students)
  useEffect(() => {
    const checkSaved = async () => {
      if (user?.role === "student" && token) {
        try {
          const result = await checkIfSaved(token, id);
          setIsSaved(result.saved);
        } catch (err) {
          console.error("Failed to check saved status:", err);
        }
      }
    };
    checkSaved();
  }, [user, token, id]);

  // Handle apply
  const handleApply = async () => {
    if (!user || !token) {
      navigate("/login");
      return;
    }

    setApplyLoading(true);
    try {
      await applyToJob(token, id);
      setApplied(true);
      setMessage({ type: "success", text: "Application submitted successfully!" });
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Failed to apply";
      setMessage({ type: "error", text: errorMsg });
    } finally {
      setApplyLoading(false);
    }
  };

  // Handle save toggle
  const handleToggleSave = async () => {
    if (!user || !token) return;
    try {
      const result = await toggleSaveJob(token, id);
      setIsSaved(result.saved);
    } catch (err) {
      console.error("Failed to toggle save:", err);
    }
  };

  // Format date
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const typeLabel = {
    "full-time": "Full Time",
    "part-time": "Part Time",
    internship: "Internship",
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Job Not Found</h2>
        <p className="text-gray-500 mb-4">This job may have been removed or doesn&apos;t exist.</p>
        <button
          onClick={() => navigate("/jobs")}
          className="text-primary-600 font-medium hover:text-primary-700"
        >
          ← Back to Jobs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <button
        onClick={() => navigate("/jobs")}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Jobs
      </button>

      {/* Message */}
      {message.text && (
        <div
          className={`flex items-center gap-2 p-3 mb-6 rounded-lg text-sm ${
            message.type === "success"
              ? "bg-green-50 border border-green-200 text-green-700"
              : "bg-red-50 border border-red-200 text-red-700"
          }`}
        >
          {message.type === "success" ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
          {message.text}
        </div>
      )}

      {/* Main Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-3">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-primary-100">
                <span className="flex items-center gap-1.5">
                  <Building2 size={16} />
                  {job.postedBy?.company || job.postedBy?.name}
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin size={16} />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={16} />
                  {typeLabel[job.type] || job.type}
                </span>
              </div>
            </div>

            {/* Save button (for students) */}
            {user?.role === "student" && (
              <button
                onClick={handleToggleSave}
                className={`p-3 rounded-xl transition-colors ${
                  isSaved
                    ? "bg-accent-500 text-white"
                    : "bg-white/20 text-white hover:bg-white/30"
                }`}
                title={isSaved ? "Unsave" : "Save for later"}
              >
                {isSaved ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
              </button>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-8">
          {/* AI Match Score (for students) */}
          {matchScore && (
            <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100 flex items-start gap-4">
              <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-200 text-primary-600">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">AI Job Match Score</h3>
                <MatchBadge matchPercent={matchScore.matchPercent} reason={matchScore.reason} showReason={true} />
              </div>
            </div>
          )}

          {/* Skills */}
          {job.requirements && job.requirements.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.requirements.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-primary-50 text-primary-700 text-sm font-medium rounded-lg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Job Description</h3>
            <div className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {job.description}
            </div>
          </div>

          {/* Recruiter Info */}
          <div className="mb-8 p-4 bg-gray-50 rounded-xl">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Posted By</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                <Building2 size={18} className="text-primary-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">{job.postedBy?.name}</p>
                {job.postedBy?.email && (
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Mail size={12} />
                    {job.postedBy.email}
                  </p>
                )}
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-3">
              Posted on {formatDate(job.createdAt)}
            </p>
          </div>

          {/* Apply Button (for students only) */}
          {user?.role === "student" && !applied && (
            <button
              onClick={handleApply}
              disabled={applyLoading}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50"
            >
              <Send size={18} />
              {applyLoading ? "Applying..." : "Apply Now"}
            </button>
          )}

          {applied && (
            <div className="flex items-center gap-2 text-green-600 font-medium">
              <CheckCircle size={20} />
              You&apos;ve applied to this job!
            </div>
          )}

          {!user && (
            <button
              onClick={() => navigate("/login")}
              className="px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Login to Apply
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobDetailsPage;
