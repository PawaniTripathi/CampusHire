import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { updateProfile, uploadResume } from "../api/authApi";
import { API_BASE_URL } from "../api/config";
import {
  User,
  Mail,
  GraduationCap,
  Code,
  FileUp,
  CheckCircle,
  AlertCircle,
  Building2,
  Sparkles,
} from "lucide-react";

const ProfilePage = () => {
  const { user, token, updateUser } = useAuth();

  const [name, setName] = useState("");
  const [education, setEducation] = useState("");
  const [skills, setSkills] = useState("");
  const [company, setCompany] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // Pre-fill form with current user data
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEducation(user.education || "");
      setSkills(user.skills?.join(", ") || "");
      setCompany(user.company || "");
    }
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      const skillsArray = skills.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
      const updatedData = { name, education, skills: skillsArray, company };
      const updatedUser = await updateProfile(token, updatedData);
      updateUser(updatedUser);
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to update profile",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResumeUpload = async () => {
    if (!resumeFile) return;
    setUploading(true);
    setMessage({ type: "", text: "" });
    try {
      const result = await uploadResume(token, resumeFile);
      updateUser({ ...user, resume: result.resume });
      setMessage({ type: "success", text: "Resume uploaded successfully!" });
      setResumeFile(null);
    } catch (err) {
      setMessage({
        type: "error",
        text: err.response?.data?.message || "Failed to upload resume",
      });
    } finally {
      setUploading(false);
    }
  };

  const inputClass = "input-premium pl-10";

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#fafaf9" }}>
      {/* Page Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={14} className="text-amber-400" />
            <span className="text-xs font-semibold text-white/50 uppercase tracking-widest">
              Account
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-1">
            My Profile
          </h1>
          <p className="text-sm text-white/50">
            Update your personal information and resume
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Message */}
        {message.text && (
          <div
            className="flex items-center gap-2.5 p-4 mb-6 rounded-xl text-sm font-medium"
            style={
              message.type === "success"
                ? { background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46" }
                : { background: "#fef2f2", border: "1px solid #fecaca", color: "#991b1b" }
            }
          >
            {message.type === "success" ? (
              <CheckCircle size={16} />
            ) : (
              <AlertCircle size={16} />
            )}
            {message.text}
          </div>
        )}

        {/* Profile Card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "#ffffff",
            border: "1px solid rgba(30,27,75,0.08)",
            boxShadow: "0 1px 3px rgba(30,27,75,0.06), 0 8px 32px rgba(30,27,75,0.08)",
          }}
        >
          {/* User info header */}
          <div
            className="px-8 py-6 flex items-center gap-5"
            style={{
              background: "linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(245,158,11,0.03) 100%)",
              borderBottom: "1px solid rgba(30,27,75,0.07)",
            }}
          >
            {/* Avatar with gradient ring */}
            <div
              className="flex-shrink-0 p-0.5 rounded-full"
              style={{
                background: "linear-gradient(135deg, #6366f1, #f59e0b)",
              }}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-extrabold text-white"
                style={{ background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)" }}
              >
                {user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">{user?.name}</h2>
              <p className="text-sm text-slate-400 flex items-center gap-1.5 mt-0.5">
                <Mail size={13} />
                {user?.email}
              </p>
              <span
                className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize"
                style={{
                  background: "#eef2ff",
                  color: "#4338ca",
                  border: "1px solid #c7d2fe",
                }}
              >
                {user?.role}
              </span>
            </div>
          </div>

          {/* Edit Form */}
          <form onSubmit={handleSaveProfile} className="p-8 space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClass}
                />
                <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            {/* Education (student only) */}
            {user?.role === "student" && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Education
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    placeholder="e.g. B.Tech CSE, XYZ University"
                    className={inputClass}
                  />
                  <GraduationCap size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            )}

            {/* Skills (student only) */}
            {user?.role === "student" && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Skills
                  <span className="ml-1 text-xs font-normal text-slate-400">(comma-separated)</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="e.g. React, Node.js, Python, SQL"
                    className={inputClass}
                  />
                  <Code size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>

                {/* Skill preview tags */}
                {skills && (
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {skills.split(",").filter(s => s.trim()).map((skill, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 text-xs font-medium rounded-md"
                        style={{ background: "#eef2ff", color: "#4338ca", border: "1px solid #e0e7ff" }}
                      >
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Company (recruiter only) */}
            {user?.role === "recruiter" && (
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Company Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Google, TCS"
                    className={inputClass}
                  />
                  <Building2 size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="btn-primary w-full justify-center py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </form>

          {/* Resume Upload (student only) */}
          {user?.role === "student" && (
            <div
              className="px-8 pb-8"
              style={{ borderTop: "1px solid rgba(30,27,75,0.07)" }}
            >
              <div className="pt-6">
                <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-2">
                  <FileUp size={15} className="text-primary-500" />
                  Resume
                </h3>

                {user?.resume && (
                  <div
                    className="mb-4 p-3.5 rounded-xl flex items-center gap-2.5 text-sm"
                    style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46" }}
                  >
                    <CheckCircle size={15} />
                    <span>
                      Current:{" "}
                      <a
                        href={`${API_BASE_URL}/uploads/${user.resume}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline underline-offset-2"
                      >
                        {user.resume}
                      </a>
                    </span>
                  </div>
                )}

                <div className="flex gap-3">
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setResumeFile(e.target.files[0])}
                    className="flex-1 text-sm text-slate-500 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100 file:cursor-pointer file:transition-colors"
                  />
                  <button
                    onClick={handleResumeUpload}
                    disabled={!resumeFile || uploading}
                    className="btn-primary px-5 py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {uploading ? "Uploading..." : "Upload"}
                  </button>
                </div>
                <p className="text-xs text-slate-400 mt-2">PDF files only, max 5MB</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
