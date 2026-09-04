import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyApplications } from "../api/applicationsApi";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import { FileText, Building2, MapPin, Clock, ArrowRight } from "lucide-react";

const MyApplicationsPage = () => {
  const { token } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const data = await getMyApplications(token);
        setApplications(data);
      } catch (err) {
        console.error("Failed to load applications:", err);
      } finally {
        setLoading(false);
      }
    };
    loadApplications();
  }, [token]);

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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 mb-2">
            <FileText size={14} className="text-amber-400" />
            <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
              Applications
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">
            My Applications
          </h1>
          <p className="text-sm text-white/50">
            Track the status of all your job applications
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {applications.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="No applications yet"
            message="You haven't applied to any jobs. Browse jobs and start applying!"
          />
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-2xl p-5 transition-all duration-250 group hover:-translate-y-1"
                style={{
                  border: "1px solid rgba(30,27,75,0.08)",
                  borderLeft: "3px solid #6366f1",
                  boxShadow: "0 1px 3px rgba(30,27,75,0.06), 0 4px 16px rgba(30,27,75,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = "0 4px 8px rgba(30,27,75,0.08), 0 12px 32px rgba(30,27,75,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = "0 1px 3px rgba(30,27,75,0.06), 0 4px 16px rgba(30,27,75,0.06)";
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/jobs/${app.job?._id}`}
                      className="text-base font-bold text-slate-800 hover:text-primary-600 transition-colors tracking-tight"
                    >
                      {app.job?.title || "Job no longer available"}
                    </Link>

                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Building2 size={13} />
                        {app.job?.postedBy?.company || app.job?.postedBy?.name || "Unknown"}
                      </span>
                      {app.job?.location && (
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} />
                          {app.job.location}
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <Clock size={13} />
                        Applied {formatDate(app.appliedAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <StatusBadge status={app.status} />
                    <Link
                      to={`/jobs/${app.job?._id}`}
                      className="arrow-link text-xs"
                    >
                      View <ArrowRight size={11} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyApplicationsPage;
