import StatCard from './StatCard';
import './StatsGrid.css';

/** stats: [{ label, value }] */
export default function StatsGrid({ stats }) {
  return (
    <div className="stats-grid">
      {stats.map((stat) => <StatCard key={stat.label} {...stat} />)}
    </div>
  );
}
