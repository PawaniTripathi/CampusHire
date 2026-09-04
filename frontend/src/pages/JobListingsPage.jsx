import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs } from "../redux/jobsSlice";
import { useAuth } from "../context/AuthContext";
import { toggleSaveJob, getSavedJobs } from "../api/savedJobsApi";
import JobCard from "../components/JobCard";
import FilterSidebar from "../components/FilterSidebar";
import EmptyState from "../components/EmptyState";
import { Briefcase, SlidersHorizontal, X, TrendingUp } from "lucide-react";

const JobListingsPage = () => {
  const dispatch = useDispatch();
  const { jobs, loading, error } = useSelector((state) => state.jobs);
  const { user, token } = useAuth();

  const [savedJobIds, setSavedJobIds] = useState(new Set());
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => { dispatch(fetchJobs()); }, [dispatch]);

  useEffect(() => {
    const loadSavedJobs = async () => {
      if (user && user.role === "student" && token) {
        try {
          const saved = await getSavedJobs(token);
          const ids = new Set(saved.map((s) => s.job?._id));
          setSavedJobIds(ids);
        } catch (err) {
          console.error("Failed to load saved jobs:", err);
        }
      }
    };
    loadSavedJobs();
  }, [user, token]);

  const handleToggleSave = useCallback(
    async (jobId) => {
      if (!user || !token) return;
      try {
        const result = await toggleSaveJob(token, jobId);
        setSavedJobIds((prev) => {
          const next = new Set(prev);
          result.saved ? next.add(jobId) : next.delete(jobId);
          return next;
        });
      } catch (err) {
        console.error("Failed to toggle save:", err);
      }
    },
    [user, token]
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#fafaf9" }}>
      {/* Page Header Bar */}
      <div
        className="border-b"
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
          borderColor: "rgba(255,255,255,0.06)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp size={14} className="text-amber-400" />
                <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
                  Opportunities
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">
                Job Listings
              </h1>
              <p className="text-sm text-white/50">
                {jobs.length}{" "}
                {jobs.length === 1 ? "opportunity" : "opportunities"} available
              </p>
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              {showMobileFilters ? <X size={15} /> : <SlidersHorizontal size={15} />}
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Filter Sidebar — Desktop */}
          <div className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <FilterSidebar />
            </div>
          </div>

          {/* Filter Sidebar — Mobile */}
          {showMobileFilters && (
            <div
              className="lg:hidden fixed inset-0 z-40"
              style={{ background: "rgba(15,14,26,0.6)", backdropFilter: "blur(4px)" }}
              onClick={() => setShowMobileFilters(false)}
            >
              <div
                className="absolute right-0 top-0 h-full w-80 max-w-full p-4 overflow-y-auto"
                style={{ background: "#fafaf9" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-5">
                  <h2 className="font-bold text-slate-800">Filters</h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500"
                  >
                    <X size={18} />
                  </button>
                </div>
                <FilterSidebar />
              </div>
            </div>
          )}

          {/* Job Cards Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div
                  className="animate-spin rounded-full h-11 w-11 border-3"
                  style={{
                    borderColor: "#e0e7ff",
                    borderTopColor: "#4338ca",
                    borderWidth: "3px",
                  }}
                />
              </div>
            ) : error ? (
              <div className="p-4 rounded-xl text-sm font-medium"
                style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b" }}>
                {error}
              </div>
            ) : jobs.length === 0 ? (
              <EmptyState
                icon={Briefcase}
                title="No jobs found"
                message="Try adjusting your search or filters to find what you're looking for."
              />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
                {jobs.map((job) => (
                  <JobCard
                    key={job._id}
                    job={job}
                    onToggleSave={user?.role === "student" ? handleToggleSave : null}
                    isSaved={savedJobIds.has(job._id)}
                    showSaveButton={user?.role === "student"}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobListingsPage;
