// Premium color-coded status pill with animated dot for "Applied"
const StatusBadge = ({ status }) => {
  const styles = {
    Applied: {
      wrapper: "status-badge status-applied",
      dot:     "status-dot status-dot-applied",
    },
    Shortlisted: {
      wrapper: "status-badge status-shortlisted",
      dot:     "status-dot status-dot-shortlisted",
    },
    Selected: {
      wrapper: "status-badge status-selected",
      dot:     "status-dot status-dot-selected",
    },
    Rejected: {
      wrapper: "status-badge status-rejected",
      dot:     "status-dot status-dot-rejected",
    },
  };

  const style = styles[status] || {
    wrapper: "status-badge",
    dot:     "status-dot",
    style:   { background: "#f1f5f9", color: "#475569", borderColor: "#e2e8f0" },
  };

  return (
    <span className={style.wrapper}>
      <span className={style.dot} />
      {status}
    </span>
  );
};

export default StatusBadge;
