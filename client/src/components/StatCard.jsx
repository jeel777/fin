export function StatCard({ label, value }) {
  return (
    <div className="card stat-card">
      <p className="eyebrow">{label}</p>
      <h3>{value}</h3>
    </div>
  );
}
