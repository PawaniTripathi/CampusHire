import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApplicantsForJob, updateApplicationStatus } from "../api/applicationsApi";
import { API_BASE_URL } from "../api/config";
import { fetchJobById } from "../api/jobsApi";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import {
  Users,
  ArrowLeft,
  Mail,
  GraduationCap,
  Code,
  FileText,
  AlertCircle,
} from "lucide-react";

const ApplicantsPage = () => {
  const { jobId } = useParams();
  const { token } = useAuth();

  const [applicants, setApplicants] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load job info and applicants
  useEffect(() => {
    const loadData = async () => {
      try {
        const [jobData, applicantsData] = await Promise.all([
          fetchJobById(jobId),
          getApplicantsForJob(token, jobId),
        ]);
        setJob(jobData);
        setApplicants(applicantsData);
      } catch (err) {
        setError("Failed to load applicants");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [jobId, token]);

  // Handle status change for an applicant
  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const updated = await updateApplicationStatus(token, applicationId, newStatus);
      // Update local state
      setApplicants((prev) =>
        prev.map((app) =>
          app._id === applicationId ? { ...app, status: updated.status } : app
        )
      );
    } catch (err) {
      console.error("Failed to update status:", err);
      setError("Failed to update applicant status");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-200 border-t-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back + Header */}
      <Link
        to="/recruiter/dashboard"
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Applicants</h1>
        {job && (
          <p className="text-sm text-gray-500 mt-1">
            For: <span className="font-medium text-gray-700">{job.title}</span>
            {" · "}
            {applicants.length} {applicants.length === 1 ? "applicant" : "applicants"}
          </p>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 mb-6 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Applicants List */}
      {applicants.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No applicants yet"
          message="No one has applied to this job yet. Share it to attract candidates!"
        />
      ) : (
        <div className="space-y-4">
          {applicants.map((app) => (
            <div
              key={app._id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                {/* Applicant info */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {app.student?.name || "Unknown"}
                  </h3>

                  <div className="space-y-1.5 mt-2">
                    {app.student?.email && (
                      <p className="text-sm text-gray-500 flex items-center gap-1.5">
                        <Mail size={14} />
                        {app.student.email}
                      </p>
                    )}
                    {app.student?.education && (
                      <p className="text-sm text-gray-500 flex items-center gap-1.5">
                        <GraduationCap size={14} />
                        {app.student.education}
                      </p>
                    )}
                  </div>

                  {/* Skills */}
                  {app.student?.skills && app.student.skills.length > 0 && (
                    <div className="flex items-start gap-1.5 mt-3">
                      <Code size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="flex flex-wrap gap-1.5">
                        {app.student.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-2 py-0.5 bg-primary-50 text-primary-700 text-xs rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Resume link */}
                  {app.student?.resume && (
                    <a
                      href={`${API_BASE_URL}/uploads/${app.student.resume}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
                    >
                      <FileText size={14} />
                      View Resume
                    </a>
                  )}
                </div>

                {/* Status + dropdown */}
                <div className="flex flex-col items-end gap-3">
                  <StatusBadge status={app.status} />

                  <select
                    value={app.status}
                    onChange={(e) => handleStatusChange(app._id, e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white"
                  >
                    <option value="Applied">Applied</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                    <option value="Selected">Selected</option>
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicantsPage;
