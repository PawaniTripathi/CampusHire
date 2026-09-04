import { Inbox } from "lucide-react";

// Friendly empty state message shown when a list has no items
const EmptyState = ({ icon: Icon = Inbox, title, message }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div
        className="rounded-2xl p-5 mb-5"
        style={{
          background: "linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(245,158,11,0.04) 100%)",
          border: "1px solid rgba(99,102,241,0.12)",
        }}
      >
        <Icon size={38} style={{ color: "#6366f1" }} />
      </div>
      <h3 className="text-lg font-bold text-slate-700 mb-1.5 tracking-tight">{title}</h3>
      <p className="text-sm text-slate-400 text-center max-w-xs leading-relaxed">{message}</p>
    </div>
  );
};

export default EmptyState;
