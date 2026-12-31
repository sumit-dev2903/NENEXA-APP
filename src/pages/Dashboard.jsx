import {
  ArrowRight,
  Plus,
  CheckCircle2,
  Clock3,
  CircleDashed,
  CalendarDays,
  Sparkles,
} from "lucide-react";

export default function Dashboard({ tasks, onAdd }) {
  const stats = [
    {
      title: "Total Tasks",
      value: tasks.length,
      icon: CircleDashed,
      note: "Your entire workspace",
    },
    {
      title: "To Do",
      value: tasks.filter((t) => t.status === "To Do").length,
      icon: Clock3,
      note: "Waiting to get started",
    },
    {
      title: "In Progress",
      value: tasks.filter((t) => t.status === "In Progress").length,
      icon: CircleDashed,
      note: "Currently in motion",
    },
    {
      title: "Completed",
      value: tasks.filter((t) => t.status === "Completed").length,
      icon: CheckCircle2,
      note: "Small wins matter",
    },
  ];

  return (
    <div className="dashboard">
      <section className="welcome-section">
        <div>
          <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
          <h1>Make today <span>meaningful.</span></h1>
          <p>A little progress each day adds up to remarkable results.</p>
        </div>

        <button className="primary-button" onClick={onAdd}>
          <Plus size={18} /> Create task
        </button>
      </section>

      <section className="stats-grid">
        {stats.map(({ title, value, note, icon: Icon }) => (
          <article className="stat-card" key={title}>
            <div className="stat-top">
              <span>{title}</span>
              <div className="stat-icon">
                <Icon size={19} />
              </div>
            </div>
            <h2>{String(value).padStart(2, "0")}</h2>
            <p>{note}</p>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="panel task-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">YOUR WORKSPACE</span>
              <h2>Recent tasks</h2>
            </div>
          </div>

          {tasks.length ? (
            <div className="dashboard-task-list">
              {tasks.slice(0, 5).map((task) => (
                <div className="dashboard-task" key={task.id}>
                  <div>
                    <strong>{task.title}</strong>
                    <span>{task.status}</span>
                  </div>
                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">
                <CheckCircle2 size={27} />
              </div>
              <h3>Your space is ready.</h3>
              <p>Start by creating your first task.</p>
              <button className="secondary-button" onClick={onAdd}>
                <Plus size={16} /> Add your first task
              </button>
            </div>
          )}
        </article>

        <article className="panel focus-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">A MOMENT FOR YOU</span>
              <h2>Daily focus</h2>
            </div>
            <Sparkles size={20} className="gold-icon" />
          </div>

          <div className="focus-content">
            <div className="focus-decoration">
              <CalendarDays size={25} />
            </div>
            <h3>One thing at a time.</h3>
            <p>
              Give your attention to what matters most.
              You don't have to do everything at once.
            </p>
          </div>

          <div className="focus-footer">LESS NOISE. MORE MEANING.</div>
        </article>
      </section>

      <footer className="dashboard-footer">
        <span>NENEXA</span>
        <span>Designed for a clearer mind.</span>
      </footer>
    </div>
  );
}