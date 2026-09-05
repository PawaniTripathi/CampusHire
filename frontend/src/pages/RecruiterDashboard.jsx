import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchRecruiterJobs, deleteJob } from "../api/jobsApi";
import EmptyState from "../components/EmptyState";
import {
  Briefcase,
  Plus,
  Edit,
  Trash2,
  Users,
  MapPin,
  Clock,
  AlertCircle,
  LayoutDashboard,
} from "lucide-react";

const RecruiterDashboard = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await fetchRecruiterJobs(token);
        setJobs(data);
      } catch (err) {
        setError("Failed to load your job postings");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadJobs();
  }, [token]);

  const handleDelete = async (jobId) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;
    try {
      await deleteJob(token, jobId);
      setJobs((prev) => prev.filter((j) => j._id !== jobId));
    } catch (err) {
      console.error("Failed to delete job:", err);
      setError("Failed to delete job posting");
    }
  };

  const TYPE_STYLES = {
    "full-time":  { label: "Full Time",  color: "#6366f1", bg: "#eef2ff" },
    "part-time":  { label: "Part Time",  color: "#f59e0b", bg: "#fffbeb" },
    internship:   { label: "Internship", color: "#10b981", bg: "#ecfdf5" },
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-IN", {
      year: "numeric", month: "short", day: "numeric",
    });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div
          className="animate-spin rounded-full h-11 w-11"
          style={{ border: "3px solid #e0e7ff", borderTopColor: "#4338ca" }}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#fafaf9" }}>
      {/* Page Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <LayoutDashboard size={14} className="text-amber-400" />
                <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
                  Recruiter
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">
                Dashboard
              </h1>
              <p className="text-sm text-white/50">
                {jobs.length} active job {jobs.length === 1 ? "posting" : "postings"}
              </p>
            </div>

            <Link
              to="/recruiter/post-job"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-px"
              style={{
                background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                color: "white",
                boxShadow: "0 2px 10px rgba(245,158,11,0.35)",
              }}
            >
              <Plus size={16} />
              Post New Job
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error */}
        {error && (
          <div
            className="flex items-center gap-2.5 p-4 mb-6 rounded-xl text-sm font-medium"
            style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b" }}
          >
            <AlertCircle size={15} />
            {error}
          </div>
        )}

        {/* Jobs List */}
        {jobs.length === 0 ? (
          <EmptyState
            icon={Briefcase}
            title="No job postings yet"
            message="Start by creating your first job posting to attract candidates."
          />
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => {
              const ts = TYPE_STYLES[job.type] || { label: job.type, color: "#94a3b8", bg: "#f1f5f9" };
              return (
                <div
                  key={job._id}
                  className="bg-white rounded-2xl p-6 transition-all duration-250"
                  style={{
                    border: "1px solid rgba(30,27,75,0.08)",
                    borderLeft: `3px solid ${ts.color}`,
                    boxShadow: "0 1px 3px rgba(30,27,75,0.06), 0 4px 16px rgba(30,27,75,0.06)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 4px 8px rgba(30,27,75,0.08), 0 12px 32px rgba(30,27,75,0.12)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 1px 3px rgba(30,27,75,0.06), 0 4px 16px rgba(30,27,75,0.06)";
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <Link
                          to={`/jobs/${job._id}`}
                          className="text-base font-bold text-slate-800 hover:text-primary-600 transition-colors tracking-tight"
                        >
                          {job.title}
                        </Link>
                        <span
                          className="text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: ts.bg, color: ts.color }}
                        >
                          {ts.label}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={13} />
                          Posted {formatDate(job.createdAt)}
                        </span>
                      </div>

                      {/* Skills */}
                      {job.requirements && job.requirements.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {job.requirements.map((skill, index) => (
                            <span
                              key={index}
                              className="px-2.5 py-0.5 text-xs font-medium rounded-md"
                              style={{ background: "#eef2ff", color: "#4338ca", border: "1px solid #e0e7ff" }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Link
                        to={`/recruiter/applicants/${job._id}`}
                        className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold rounded-xl transition-all duration-200"
                        style={{
                          color: "#4338ca",
                          border: "1.5px solid #c7d2fe",
                          background: "#eef2ff",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#e0e7ff"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "#eef2ff"; }}
                      >
                        <Users size={15} />
                        Applicants
                      </Link>
                      <button
                        onClick={() => navigate(`/recruiter/edit-job/${job._id}`)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: "#94a3b8" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#4338ca"; e.currentTarget.style.background = "#eef2ff"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.background = "transparent"; }}
                        title="Edit"
                      >
                        <Edit size={17} />
                      </button>
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="p-2 rounded-lg transition-colors"
                        style={{ color: "#94a3b8" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "#dc2626"; e.currentTarget.style.background = "#fef2f2"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "#94a3b8"; e.currentTarget.style.background = "transparent"; }}
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;
