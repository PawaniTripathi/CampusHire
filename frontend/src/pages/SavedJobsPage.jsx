import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getSavedJobs, toggleSaveJob } from "../api/savedJobsApi";
import JobCard from "../components/JobCard";
import EmptyState from "../components/EmptyState";
import { Bookmark } from "lucide-react";

const SavedJobsPage = () => {
  const { token } = useAuth();
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSavedJobs = async () => {
      try {
        const data = await getSavedJobs(token);
        setSavedJobs(data);
      } catch (err) {
        console.error("Failed to load saved jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    loadSavedJobs();
  }, [token]);

  // Handle unsave — removes from the list
  const handleToggleSave = async (jobId) => {
    try {
      await toggleSaveJob(token, jobId);
      setSavedJobs((prev) => prev.filter((s) => s.job?._id !== jobId));
    } catch (err) {
      console.error("Failed to unsave:", err);
    }
  };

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
          <div className="flex items-center gap-2 mb-2">
            <Bookmark size={14} className="text-amber-400" />
            <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
              Bookmarks
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">
            Saved Jobs
          </h1>
          <p className="text-sm text-white/50">
            {savedJobs.length} job{savedJobs.length !== 1 ? "s" : ""} bookmarked for later
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {savedJobs.length === 0 ? (
          <EmptyState
            icon={Bookmark}
            title="No saved jobs"
            message="Bookmark jobs you're interested in and they'll show up here."
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {savedJobs.map((saved) => (
              <JobCard
                key={saved._id}
                job={saved.job}
                onToggleSave={handleToggleSave}
                isSaved={true}
                showSaveButton={true}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SavedJobsPage;
