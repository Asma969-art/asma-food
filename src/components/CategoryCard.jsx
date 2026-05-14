// src/components/StatsCards.jsx

function StatsCards({ students }) {
  const total = students.length;

  const admitted = students.filter(
    (s) => Number(s.grade) >= 10
  ).length;

  const average =
    total > 0
      ? (
          students.reduce(
            (sum, s) =>
              sum + Number(s.grade),
            0
          ) / total
        ).toFixed(1)
      : 0;

  const success =
    total > 0
      ? ((admitted / total) * 100).toFixed(0)
      : 0;

  const stats = [
    {
      title: "Étudiants",
      value: total,
      icon: "🎓",
    },
    {
      title: "Moyenne",
      value: average,
      icon: "📊",
    },
    {
      title: "Admis",
      value: admitted,
      icon: "✅",
    },
    {
      title: "Réussite",
      value: `${success}%`,
      icon: "🚀",
    },
  ];

  return (
    <div className="stats-grid">

      {stats.map((stat, index) => (
        <div
          key={index}
          className="stat-card"
        >
          <div className="stat-top">
            <span className="stat-icon">
              {stat.icon}
            </span>
          </div>

          <h3>{stat.title}</h3>

          <span className="stat-value">
            {stat.value}
          </span>
        </div>
      ))}

    </div>
  );
}

export default StatsCards;