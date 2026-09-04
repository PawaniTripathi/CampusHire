import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Briefcase,
  Users,
  Search,
  ArrowRight,
  Sparkles,
  Shield,
  Zap,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

// Simple scroll-reveal hook
function useScrollReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    // Observe all .reveal children within the ref
    const items = el.querySelectorAll(".reveal");
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return ref;
}

const HomePage = () => {
  const { user } = useAuth();
  const featuresRef = useScrollReveal();
  const ctaRef = useScrollReveal();
  const statsRef = useScrollReveal();

  const stats = [
    { value: "2,400+", label: "Active Jobs" },
    { value: "850+", label: "Companies" },
    { value: "12K+", label: "Students Placed" },
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#fafaf9" }}>

      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden hero-mesh hero-grain text-white min-h-[88vh] flex items-center -mt-16 pt-16">

        {/* Animated grid overlay */}
        <div className="absolute inset-0 hero-grid-overlay pointer-events-none" style={{ zIndex: 1 }} />

        {/* Animated blobs */}
        <div
          className="hero-blob absolute"
          style={{
            width: "480px", height: "480px",
            top: "-120px", right: "5%",
            background: "radial-gradient(circle, rgba(99,102,241,0.28) 0%, transparent 70%)",
            zIndex: 2,
          }}
        />
        <div
          className="hero-blob hero-blob-secondary absolute"
          style={{
            width: "360px", height: "360px",
            bottom: "-80px", left: "8%",
            background: "radial-gradient(circle, rgba(245,158,11,0.14) 0%, transparent 70%)",
            zIndex: 2,
          }}
        />
        <div
          className="hero-blob absolute"
          style={{
            width: "300px", height: "300px",
            top: "40%", right: "35%",
            background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)",
            animationDelay: "-2s",
            zIndex: 2,
          }}
        />

        {/* Hero content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full" style={{ zIndex: 3 }}>
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Text */}
            <div className="max-w-xl">
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-medium"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.18)",
                }}>
                <Sparkles size={14} className="text-amber-400" />
                <span className="text-white/90">Your campus placement partner</span>
              </div>

              {/* Headline */}
              <h1 className="heading-display text-5xl sm:text-6xl lg:text-6xl text-white mb-6">
                Find Your Dream{" "}
                <span className="gradient-text">Career</span>{" "}
                Opportunity
              </h1>

              <p className="text-lg text-white/70 mb-10 leading-relaxed">
                Connect with top recruiters, explore internships and full-time
                roles, and take the first step toward your professional journey —
                all in one place.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-12">
                <Link to="/jobs" className="btn-accent text-base px-7 py-3.5">
                  <Search size={18} />
                  Browse Jobs
                </Link>
                {!user && (
                  <Link to="/signup" className="btn-outline-white text-base px-7 py-3.5">
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                )}
              </div>

              {/* Social proof chips */}
              <div className="flex flex-wrap items-center gap-4">
                {[
                  "Free for students",
                  "No login to browse",
                  "Instant apply",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-1.5 text-sm text-white/60">
                    <CheckCircle size={14} className="text-emerald-400" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Stats glass card */}
            <div className="hidden lg:block">
              <div
                className="rounded-2xl p-8"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.25)",
                }}
              >
                {/* Mini stats */}
                <div className="grid grid-cols-3 gap-6 mb-8">
                  {stats.map(({ value, label }) => (
                    <div key={label} className="text-center">
                      <div className="text-3xl font-extrabold text-white tracking-tight">{value}</div>
                      <div className="text-xs text-white/50 mt-1 font-medium">{label}</div>
                    </div>
                  ))}
                </div>

                {/* Mock job previews */}
                <div className="space-y-3">
                  {[
                    { role: "Frontend Developer", company: "Razorpay", type: "Full Time", color: "#6366f1" },
                    { role: "ML Intern", company: "Google", type: "Internship", color: "#10b981" },
                    { role: "Product Designer", company: "Notion", type: "Full Time", color: "#f59e0b" },
                  ].map((job, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-3.5 rounded-xl"
                      style={{
                        background: "rgba(255,255,255,0.07)",
                        border: "1px solid rgba(255,255,255,0.09)",
                        borderLeft: `3px solid ${job.color}`,
                      }}
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{job.role}</div>
                        <div className="text-xs text-white/50 mt-0.5">{job.company}</div>
                      </div>
                      <span
                        className="text-xs font-medium px-2.5 py-1 rounded-full"
                        style={{ background: `${job.color}22`, color: job.color }}
                      >
                        {job.type}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-white/40">Updated daily</span>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Live listings
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom fade into next section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, #fafaf9)",
            zIndex: 4,
          }}
        />
      </section>

      {/* ── FEATURES SECTION ─────────────────────────────────────── */}
      <section className="py-24 section-white" ref={featuresRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="text-center mb-16 reveal">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary-50 text-primary-600 border border-primary-100">
              <TrendingUp size={12} />
              Why CampusHire
            </div>
            <h2 className="heading-section text-3xl sm:text-4xl mb-4">
              Everything you need to launch your career
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto text-base">
              A focused, powerful platform built for campus placements and internships.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="card-premium card-accent-primary p-8 reveal reveal-delay-1 group">
              <div className="icon-tint-primary mb-5">
                <Search size={22} className="text-primary-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                Smart Job Search
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Filter by title, type, location, and skills. Our match scoring
                instantly shows how well each role fits your profile.
              </p>
              <div className="mt-5 pt-5 border-t border-slate-100">
                <Link to="/jobs" className="arrow-link text-primary-600">
                  Browse jobs <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="card-premium card-accent-success p-8 reveal reveal-delay-2 group">
              <div className="icon-tint-success mb-5">
                <Zap size={22} className="text-success-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                One-Click Apply
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Apply instantly and track every application in real-time — from
                Applied → Shortlisted → Selected, all in one dashboard.
              </p>
              <div className="mt-5 pt-5 border-t border-slate-100">
                <Link to="/my-applications" className="arrow-link text-success-600">
                  Track applications <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="card-premium card-accent-amber p-8 reveal reveal-delay-3 group">
              <div className="icon-tint-amber mb-5">
                <Shield size={22} className="text-amber-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 tracking-tight">
                Students &amp; Recruiters
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                Students browse and apply. Recruiters post jobs and manage
                applicants. Simple, secure, and role-based access.
              </p>
              <div className="mt-5 pt-5 border-t border-slate-100">
                <Link to="/signup" className="arrow-link text-amber-600">
                  Get started <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA CARDS SECTION ────────────────────────────────────── */}
      <section className="py-24 section-warm section-dot-grid" ref={ctaRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 reveal">
            <h2 className="heading-section text-3xl sm:text-4xl mb-3">
              Built for everyone on campus
            </h2>
            <p className="text-slate-500 max-w-md mx-auto">
              Whether you're job hunting or talent hunting — we've got you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Student CTA */}
            <div
              className="card-premium p-8 reveal reveal-delay-1 group"
              style={{ borderTop: "3px solid #6366f1" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="icon-tint-primary">
                  <Briefcase size={22} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">For Students</h3>
              </div>
              <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                Create your profile, upload your resume, and start applying to
                jobs and internships. Track every application in one place.
              </p>
              <ul className="space-y-2 mb-7">
                {["Free forever", "Real-time status updates", "AI match scoring"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle size={14} className="text-primary-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to={user?.role === "student" ? "/jobs" : "/signup"}
                className="btn-primary w-full justify-center py-3"
              >
                {user?.role === "student" ? "Browse Jobs" : "Sign Up as Student"}
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Recruiter CTA */}
            <div
              className="card-premium p-8 reveal reveal-delay-2 group"
              style={{ borderTop: "3px solid #f59e0b" }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="icon-tint-amber">
                  <Users size={22} className="text-amber-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">For Recruiters</h3>
              </div>
              <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                Post job openings, review applications, and manage the hiring
                pipeline. Find the best campus talent effortlessly.
              </p>
              <ul className="space-y-2 mb-7">
                {["Post unlimited jobs", "Applicant management", "Shortlist & select"].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckCircle size={14} className="text-amber-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to={user?.role === "recruiter" ? "/recruiter/dashboard" : "/signup"}
                className="btn-accent w-full justify-center py-3"
              >
                {user?.role === "recruiter" ? "Go to Dashboard" : "Sign Up as Recruiter"}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ──────────────────────────────────────────── */}
      <section className="py-16 section-white border-y border-slate-100" ref={statsRef}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            {[
              { value: "2,400+", label: "Active Listings", color: "text-primary-600" },
              { value: "850+",   label: "Partner Companies", color: "text-amber-600" },
              { value: "12K+",   label: "Students Placed", color: "text-success-600" },
            ].map(({ value, label, color }, i) => (
              <div key={label} className={`reveal reveal-delay-${i + 1}`}>
                <div className={`text-4xl font-extrabold tracking-tight ${color} mb-1`}>{value}</div>
                <div className="text-sm text-slate-500 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <footer style={{ backgroundColor: "#0f0e1a" }} className="text-slate-400 py-10">
        <div
          className="h-px mb-10 mx-auto"
          style={{
            maxWidth: "80rem",
            background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.5), rgba(245,158,11,0.3), transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)" }}
              >
                <Briefcase size={16} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                Campus<span className="text-primary-400">Hire</span>
              </span>
            </div>
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} CampusHire. Built with ❤️ for campus placements.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-slate-600">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              All systems operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
