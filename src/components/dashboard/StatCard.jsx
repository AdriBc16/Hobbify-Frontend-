export default function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <span className="sub">{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
