import { useDispatch, useSelector } from "react-redux";
import { setSearchQuery, setFilters, clearFilters, fetchJobs } from "../redux/jobsSlice";
import { Search, SlidersHorizontal, X } from "lucide-react";

// Filter sidebar with premium styling matching the new design system
const FilterSidebar = () => {
  const dispatch = useDispatch();
  const { searchQuery, filters } = useSelector((state) => state.jobs);

  const handleSearchChange = (e) => dispatch(setSearchQuery(e.target.value));
  const handleSearch = () => dispatch(fetchJobs());
  const handleKeyDown = (e) => { if (e.key === "Enter") handleSearch(); };

  const handleTypeChange = (type) => {
    dispatch(setFilters({ type: filters.type === type ? "" : type }));
    setTimeout(() => dispatch(fetchJobs()), 0);
  };

  const handleLocationChange = (e) => dispatch(setFilters({ location: e.target.value }));
  const handleLocationSearch = () => dispatch(fetchJobs());

  const handleClearFilters = () => {
    dispatch(clearFilters());
    setTimeout(() => dispatch(fetchJobs()), 0);
  };

  const jobTypes = [
    { value: "full-time",  label: "Full Time",  dot: "#6366f1" },
    { value: "part-time",  label: "Part Time",  dot: "#f59e0b" },
    { value: "internship", label: "Internship", dot: "#10b981" },
  ];

  const hasActiveFilters = searchQuery || filters.type || filters.location;

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(30,27,75,0.08)",
        boxShadow: "0 1px 3px rgba(30,27,75,0.05), 0 4px 16px rgba(30,27,75,0.06)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{ background: "#eef2ff" }}
          >
            <SlidersHorizontal size={14} className="text-primary-600" />
          </div>
          <span className="font-bold text-slate-800 text-sm">Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-600 transition-colors px-2 py-1 rounded-lg hover:bg-red-50"
          >
            <X size={12} />
            Clear All
          </button>
        )}
      </div>

      {/* Search input */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">
          Search by title
        </label>
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleKeyDown}
            placeholder="e.g. Frontend Developer"
            className="input-premium"
          />
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
        <button
          onClick={handleSearch}
          className="btn-primary w-full justify-center mt-2.5 py-2.5 text-sm"
        >
          Search
        </button>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100 mb-5" />

      {/* Job Type filter */}
      <div className="mb-5">
        <label className="block text-xs font-semibold text-slate-500 mb-3 uppercase tracking-wide">
          Job Type
        </label>
        <div className="space-y-2.5">
          {jobTypes.map(({ value, label, dot }) => (
            <label
              key={value}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div
                className="relative w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-150"
                style={{
                  borderColor: filters.type === value ? dot : "#cbd5e1",
                  backgroundColor: filters.type === value ? dot : "transparent",
                }}
              >
                {filters.type === value && (
                  <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                    <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
                <input
                  type="checkbox"
                  checked={filters.type === value}
                  onChange={() => handleTypeChange(value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: dot }}
                />
                <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors font-medium">
                  {label}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100 mb-5" />

      {/* Location filter */}
      <div>
        <label className="block text-xs font-semibold text-slate-500 mb-2 uppercase tracking-wide">
          Location
        </label>
        <div className="relative">
          <input
            type="text"
            value={filters.location}
            onChange={handleLocationChange}
            onKeyDown={(e) => e.key === "Enter" && handleLocationSearch()}
            placeholder="e.g. Bangalore"
            className="input-premium"
            style={{ paddingLeft: "1rem" }}
          />
        </div>
        <button
          onClick={handleLocationSearch}
          className="w-full mt-2.5 px-4 py-2.5 text-sm font-semibold rounded-lg border-2 transition-all duration-200 hover:-translate-y-px"
          style={{
            borderColor: "#4338ca",
            color: "#4338ca",
            background: "transparent",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#eef2ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "transparent";
          }}
        >
          Apply Location
        </button>
      </div>
    </div>
  );
};

export default FilterSidebar;
