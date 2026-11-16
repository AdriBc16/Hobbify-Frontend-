import './ViewsChart.css';

export default function ViewsChart({ events }) {
  const max = Math.max(1, ...events.map((event) => event.views));

  return (
    <div className="panel">
      <h2>Visualizaciones por evento</h2>
      {events.map((event) => (
        <div key={event.id} className="chart-row">
          <span>{event.title}</span>
          <div className="chart-row__bar"><b style={{ width: `${(event.views / max) * 100}%` }} /></div>
          <strong>{event.views}</strong>
        </div>
      ))}
    </div>
  );
}
