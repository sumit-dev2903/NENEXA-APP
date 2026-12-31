
import React, { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard, CheckSquare, CalendarDays, Columns3,
  ChartNoAxesCombined, Tags, Bell, UserRound, Settings,
  Search, Plus, MoreHorizontal, ChevronLeft, ChevronRight,
  Download, Moon, Sun, X, Trash2, Pencil, Check,
  Clock3, Circle, CircleCheck, CircleAlert, Menu,
  Command, ArrowUpRight, ListTodo, Sparkles, LogOut,
  Filter, CalendarClock, GripVertical
} from "lucide-react";

const STORAGE_KEY = "nenexa-final-tasks";
const CATEGORY_KEY = "nenexa-final-categories";

const initialTasks = [
  { id: 1, title: "Complete Java Assignment", description: "Finish the first semester Java practical work.", category: "Study", priority: "High", status: "In Progress", due: "2027-01-02", created: "2026-12-30" },
  { id: 2, title: "Learn React Basics", description: "Understand components and hooks.", category: "Study", priority: "Medium", status: "Todo", due: "2027-01-04", created: "2026-12-30" },
  { id: 3, title: "Update Portfolio", description: "Improve the developer portfolio.", category: "Personal", priority: "Medium", status: "Todo", due: "2027-01-05", created: "2026-12-31" },
  { id: 4, title: "Project Documentation", description: "Write NENEXA project documentation.", category: "Work", priority: "High", status: "Done", due: "2026-12-30", created: "2026-12-28" },
  { id: 5, title: "Practice Programming", description: "Solve daily coding problems.", category: "Study", priority: "Low", status: "In Progress", due: "2027-01-03", created: "2026-12-29" }
];

const initialCategories = [
  { name: "Study", color: "#b49a6c" },
  { name: "Work", color: "#777f8d" },
  { name: "Personal", color: "#9a8cae" },
  { name: "Health", color: "#839b87" }
];

const navItems = [
  { id: "Dashboard", icon: LayoutDashboard },
  { id: "Tasks", icon: CheckSquare },
  { id: "Calendar", icon: CalendarDays },
  { id: "Kanban Board", icon: Columns3 },
  { id: "Analytics", icon: ChartNoAxesCombined },
  { id: "Categories", icon: Tags },
  { id: "Notifications", icon: Bell },
  { id: "Profile", icon: UserRound },
  { id: "Settings", icon: Settings }
];

const today = () => new Date().toISOString().slice(0, 10);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function formatDate(date) {
  if (!date) return "No date";
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

function App() {
  const [tasks, setTasks] = useState(() =>
    readStorage(STORAGE_KEY, initialTasks)
  );
  const [categories, setCategories] = useState(() =>
    readStorage(CATEGORY_KEY, initialCategories)
  );

  const [page, setPage] = useState("Dashboard");
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [month, setMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(today());
  const [categoryName, setCategoryName] = useState("");
  const [categoryColor, setCategoryColor] = useState("#b49a6c");

  const emptyForm = {
    title: "",
    description: "",
    category: "Study",
    priority: "Medium",
    status: "Todo",
    due: today()
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem(CATEGORY_KEY, JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const handleKeys = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        document.getElementById("global-search")?.focus();
      }

      if (e.key.toLowerCase() === "n" &&
          !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
        setForm(emptyForm);
        setEditing(null);
        setModal(true);
      }

      if (e.key === "Escape") setModal(false);
    };

    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, []);

  const completed = tasks.filter(t => t.status === "Done").length;
  const pending = tasks.filter(t => t.status !== "Done").length;
  const inProgress = tasks.filter(t => t.status === "In Progress").length;
  const overdue = tasks.filter(t =>
    t.status !== "Done" && t.due && t.due < today()
  ).length;

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase()) ||
        task.category.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const notify = (message) => setToast(message);

  const openAdd = () => {
    setForm({
      ...emptyForm,
      category: categories[0]?.name || "Study"
    });
    setEditing(null);
    setModal(true);
  };

  const openEdit = (task) => {
    setForm({ ...task });
    setEditing(task.id);
    setModal(true);
  };

  const saveTask = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    if (editing !== null) {
      setTasks(prev => prev.map(t =>
        t.id === editing ? { ...t, ...form } : t
      ));
      notify("Task updated successfully");
    } else {
      setTasks(prev => [
        ...prev,
        { ...form, id: Date.now(), created: today() }
      ]);
      notify("New task created");
    }

    setModal(false);
    setEditing(null);
    setForm(emptyForm);
  };

  const deleteTask = (id) => {
    if (!window.confirm("Delete this task permanently?")) return;
    setTasks(prev => prev.filter(t => t.id !== id));
    notify("Task deleted");
  };

  const updateStatus = (id, status) => {
    setTasks(prev => prev.map(t =>
      t.id === id ? { ...t, status } : t
    ));
  };

  const exportTasks = () => {
    const blob = new Blob(
      [JSON.stringify(tasks, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nenexa-tasks.json";
    link.click();
    URL.revokeObjectURL(url);
    notify("Tasks exported successfully");
  };

  const addCategory = (e) => {
    e.preventDefault();
    const name = categoryName.trim();
    if (!name) return;
    if (categories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      notify("Category already exists");
      return;
    }
    setCategories(prev => [...prev, { name, color: categoryColor }]);
    setCategoryName("");
    notify("Category added");
  };

  const removeCategory = (name) => {
    if (tasks.some(t => t.category === name)) {
      notify("Move its tasks to another category first");
      return;
    }
    setCategories(prev => prev.filter(c => c.name !== name));
    notify("Category removed");
  };

  const categoryColorOf = (name) =>
    categories.find(c => c.name === name)?.color || "#999";

  const changePage = (name) => {
    setPage(name);
    setMobileMenu(false);
  };

  const stats = [
    { title: "Total Tasks", value: tasks.length, icon: ListTodo, note: "All your tasks" },
    { title: "Completed", value: completed, icon: CircleCheck, note: "Successfully finished" },
    { title: "In Progress", value: inProgress, icon: Clock3, note: "Currently active" },
    { title: "Overdue", value: overdue, icon: CircleAlert, note: "Need attention" }
  ];

  function TaskCard({ task, compact = false }) {
    return (
      <article className={`task-card ${compact ? "compact" : ""}`}>
        <div className="task-top">
          <span
            className="category-dot"
            style={{ background: categoryColorOf(task.category) }}
          />
          <span className="task-category">{task.category}</span>
          <button className="icon-btn task-more" onClick={() => openEdit(task)} aria-label="Edit task">
            <MoreHorizontal size={18} />
          </button>
        </div>

        <h3>{task.title}</h3>
        {!compact && task.description && (
          <p className="task-description">{task.description}</p>
        )}

        <div className="task-meta">
          <span className={`priority priority-${task.priority.toLowerCase()}`}>
            {task.priority}
          </span>
          <span className="task-date">
            <CalendarDays size={13} />
            {formatDate(task.due)}
          </span>
        </div>

        <div className="task-footer">
          <select
            aria-label="Task status"
            value={task.status}
            onChange={e => updateStatus(task.id, e.target.value)}
            className="status-select"
          >
            <option>Todo</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>
          <div className="task-actions">
            <button className="icon-btn" onClick={() => openEdit(task)} title="Edit">
              <Pencil size={15} />
            </button>
            <button className="icon-btn danger" onClick={() => deleteTask(task.id)} title="Delete">
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  function Dashboard() {
    const recent = [...tasks].sort((a, b) =>
      b.id - a.id
    ).slice(0, 4);

    return (
      <>
        <div className="welcome-row">
          <div>
            <div className="eyebrow">YOUR WORKSPACE</div>
            <h1>Good day, <em>there.</em></h1>
            <p className="subheading">Make today meaningful. One task at a time.</p>
          </div>
          <button className="primary-btn" onClick={openAdd}>
            <Plus size={17} /> Create task
          </button>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={s.title}>
              <div className="stat-head">
                <span>{s.title}</span>
                <span className="stat-icon"><s.icon size={18} /></span>
              </div>
              <strong>{s.value}</strong>
              <small>{s.note}</small>
              <div className={`stat-line line-${i}`} />
            </div>
          ))}
        </div>

        <div className="dashboard-grid">
          <section className="panel progress-panel">
            <div className="section-heading">
              <div>
                <span className="eyebrow">YOUR PERFORMANCE</span>
                <h2>Overall progress</h2>
              </div>
              <span className="muted-label">All tasks</span>
            </div>
            <div className="progress-content">
              <div className="progress-ring" style={{ "--progress": `${completionRate * 3.6}deg` }}>
                <div>
                  <strong>{completionRate}%</strong>
                  <small>Completed</small>
                </div>
              </div>
              <div className="progress-legend">
                <p><i className="legend-dot done-dot" /> Completed <b>{completed}</b></p>
                <p><i className="legend-dot active-dot" /> In progress <b>{inProgress}</b></p>
                <p><i className="legend-dot todo-dot" /> To do <b>{tasks.filter(t => t.status === "Todo").length}</b></p>
              </div>
            </div>
          </section>

          <section className="panel focus-panel">
            <div className="section-heading">
              <div>
                <span className="eyebrow">STAY FOCUSED</span>
                <h2>Workspace overview</h2>
              </div>
              <Sparkles size={20} />
            </div>
            <div className="focus-number">{pending}</div>
            <p>Tasks waiting for your attention.</p>
            <button className="text-btn" onClick={() => changePage("Tasks")}>
              View all tasks <ArrowUpRight size={15} />
            </button>
          </section>
        </div>

        <section className="panel recent-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">KEEP MOVING</span>
              <h2>Recent tasks</h2>
            </div>
            <button className="text-btn" onClick={() => changePage("Tasks")}>
              View all <ArrowUpRight size={15} />
            </button>
          </div>
          {recent.length ? (
            <div className="recent-list">
              {recent.map(task => (
                <div className="recent-item" key={task.id}>
                  <button
                    className={`complete-toggle ${task.status === "Done" ? "is-done" : ""}`}
                    onClick={() => updateStatus(task.id, task.status === "Done" ? "Todo" : "Done")}
                  >
                    {task.status === "Done" ? <Check size={15} /> : <Circle size={15} />}
                  </button>
                  <div className="recent-title">
                    <strong>{task.title}</strong>
                    <small>{task.category} · {formatDate(task.due)}</small>
                  </div>
                  <span className={`priority priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </div>
              ))}
            </div>
          ) : <EmptyState text="No tasks yet. Create your first task." />}
        </section>
      </>
    );
  }

  function TasksPage() {
    return (
      <>
        <PageHeader title="My Tasks" subtitle="Organise your work and make progress." action={openAdd} />
        <div className="filter-bar">
          <div className="filter-selects">
            <Filter size={16} />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option>All</option><option>Todo</option><option>In Progress</option><option>Done</option>
            </select>
            <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}>
              <option>All</option><option>High</option><option>Medium</option><option>Low</option>
            </select>
          </div>
          <span className="muted-label">{filteredTasks.length} tasks found</span>
        </div>
        <div className="task-grid">
          {filteredTasks.map(task => <TaskCard key={task.id} task={task} />)}
        </div>
        {!filteredTasks.length && <EmptyState text="No matching tasks found." />}
      </>
    );
  }

  function CalendarPage() {
    const year = month.getFullYear();
    const m = month.getMonth();
    const firstDay = new Date(year, m, 1).getDay();
    const days = new Date(year, m + 1, 0).getDate();
    const cells = [...Array(firstDay).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
    const selectedTasks = tasks.filter(t => t.due === selectedDate);

    const dateString = day =>
      `${year}-${String(m + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    return (
      <>
        <PageHeader title="Calendar" subtitle="Your schedule, beautifully organised." action={openAdd} />
        <div className="calendar-layout">
          <section className="panel calendar-panel">
            <div className="calendar-header">
              <h2>{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</h2>
              <div className="calendar-controls">
                <button className="icon-btn" onClick={() => setMonth(new Date(year, m - 1, 1))}><ChevronLeft /></button>
                <button className="today-btn" onClick={() => { setMonth(new Date()); setSelectedDate(today()); }}>Today</button>
                <button className="icon-btn" onClick={() => setMonth(new Date(year, m + 1, 1))}><ChevronRight /></button>
              </div>
            </div>
            <div className="calendar-grid">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => <div className="weekday" key={d}>{d}</div>)}
              {cells.map((day, i) => {
                if (!day) return <div key={`empty-${i}`} className="calendar-cell empty" />;
                const ds = dateString(day);
                const count = tasks.filter(t => t.due === ds).length;
                return (
                  <button
                    key={ds}
                    onClick={() => setSelectedDate(ds)}
                    className={`calendar-cell ${selectedDate === ds ? "selected-day" : ""} ${today() === ds ? "today-day" : ""}`}
                  >
                    <span>{day}</span>
                    {count > 0 && <i className="calendar-indicator">{count}</i>}
                  </button>
                );
              })}
            </div>
          </section>
          <section className="panel agenda-panel">
            <span className="eyebrow">DAILY AGENDA</span>
            <h2>{formatDate(selectedDate)}</h2>
            {selectedTasks.length ? selectedTasks.map(t => (
              <div className="agenda-item" key={t.id}>
                <span className="agenda-line" />
                <div><strong>{t.title}</strong><small>{t.category} · {t.status}</small></div>
                <button className="icon-btn" onClick={() => openEdit(t)}><Pencil size={15} /></button>
              </div>
            )) : <EmptyState text="Nothing scheduled for this day." />}
            <button className="secondary-btn full-btn" onClick={() => {
              setForm({ ...emptyForm, due: selectedDate });
              setEditing(null);
              setModal(true);
            }}><Plus size={15} /> Add to this date</button>
          </section>
        </div>
      </>
    );
  }

  function KanbanPage() {
    const columns = ["Todo", "In Progress", "Done"];
    const [dragged, setDragged] = useState(null);

    return (
      <>
        <PageHeader title="Kanban Board" subtitle="Move tasks through your workflow." action={openAdd} />
        <div className="kanban-board">
          {columns.map((column, index) => {
            const items = tasks.filter(t => t.status === column);
            return (
              <section
                className="kanban-column"
                key={column}
                onDragOver={e => e.preventDefault()}
                onDrop={() => {
                  if (dragged) updateStatus(dragged, column);
                  setDragged(null);
                }}
              >
                <div className="kanban-heading">
                  <span className={`column-indicator column-${index}`} />
                  <h3>{column}</h3>
                  <span className="count-pill">{items.length}</span>
                </div>
                <div className="kanban-cards">
                  {items.map(task => (
                    <div
                      draggable
                      onDragStart={() => setDragged(task.id)}
                      onDragEnd={() => setDragged(null)}
                      key={task.id}
                    >
                      <TaskCard task={task} compact />
                    </div>
                  ))}
                  {!items.length && <div className="kanban-empty">Drop tasks here</div>}
                </div>
                <button className="kanban-add" onClick={() => {
                  setForm({ ...emptyForm, status: column });
                  setEditing(null);
                  setModal(true);
                }}><Plus size={15} /> Add task</button>
              </section>
            );
          })}
        </div>
        <p className="helper-text"><GripVertical size={14} /> Drag any task card to another column to update its status.</p>
      </>
    );
  }

  function AnalyticsPage() {
    const byPriority = ["High", "Medium", "Low"].map(priority => ({
      name: priority,
      count: tasks.filter(t => t.priority === priority).length
    }));
    const byCategory = categories.map(cat => ({
      name: cat.name,
      count: tasks.filter(t => t.category === cat.name).length,
      color: cat.color
    }));
    const max = Math.max(1, ...byPriority.map(x => x.count));

    return (
      <>
        <PageHeader title="Analytics" subtitle="Understand your productivity at a glance." />
        <div className="stats-grid analytics-stats">
          {stats.slice(0, 3).map(s => (
            <div className="stat-card" key={s.title}>
              <div className="stat-head">{s.title}<s.icon size={17} /></div>
              <strong>{s.value}</strong>
              <small>Current workspace</small>
            </div>
          ))}
        </div>
        <div className="analytics-grid">
          <section className="panel">
            <span className="eyebrow">TASK BREAKDOWN</span>
            <h2>Priority distribution</h2>
            <div className="bar-chart">
              {byPriority.map(item => (
                <div className="bar-row" key={item.name}>
                  <span>{item.name}</span>
                  <div className="bar-track"><div className={`bar-fill bar-${item.name.toLowerCase()}`} style={{ width: `${item.count / max * 100}%` }} /></div>
                  <b>{item.count}</b>
                </div>
              ))}
            </div>
          </section>
          <section className="panel">
            <span className="eyebrow">WORKSPACE MIX</span>
            <h2>Category distribution</h2>
            <div className="category-analytics">
              {byCategory.map(item => (
                <div className="category-analytics-row" key={item.name}>
                  <span className="category-dot" style={{ background: item.color }} />
                  <span>{item.name}</span>
                  <b>{item.count}</b>
                </div>
              ))}
              {!byCategory.length && <EmptyState text="Add categories to see analytics." />}
            </div>
          </section>
        </div>
        <section className="panel completion-panel">
          <div>
            <span className="eyebrow">YOUR COMPLETION RATE</span>
            <h2>Tasks completed</h2>
            <p className="muted-label">{completed} out of {tasks.length} tasks completed</p>
          </div>
          <strong className="big-rate">{completionRate}%</strong>
          <div className="wide-progress"><span style={{ width: `${completionRate}%` }} /></div>
        </section>
      </>
    );
  }

  function CategoriesPage() {
    return (
      <>
        <PageHeader title="Categories" subtitle="Keep different areas of life organised." />
        <section className="panel category-form-panel">
          <h2>Create a category</h2>
          <form className="category-form" onSubmit={addCategory}>
            <input value={categoryName} onChange={e => setCategoryName(e.target.value)} placeholder="Category name" required />
            <input type="color" value={categoryColor} onChange={e => setCategoryColor(e.target.value)} aria-label="Category colour" />
            <button className="primary-btn"><Plus size={16} /> Add category</button>
          </form>
        </section>
        <div className="category-grid">
          {categories.map(cat => {
            const count = tasks.filter(t => t.category === cat.name).length;
            return (
              <div className="category-card" key={cat.name}>
                <div className="category-card-top">
                  <span className="category-symbol" style={{ background: cat.color + "22", color: cat.color }}><Tags size={21} /></span>
                  <button className="icon-btn danger" onClick={() => removeCategory(cat.name)}><Trash2 size={16} /></button>
                </div>
                <h3>{cat.name}</h3>
                <p>{count} {count === 1 ? "task" : "tasks"}</p>
                <div className="category-progress"><span style={{ background: cat.color, width: `${tasks.length ? count / tasks.length * 100 : 0}%` }} /></div>
              </div>
            );
          })}
        </div>
      </>
    );
  }

  function NotificationsPage() {
    const notices = [
      ...tasks.filter(t => t.status !== "Done" && t.due < today()).map(t => ({
        title: `Overdue: ${t.title}`, description: `Due ${formatDate(t.due)}`, type: "danger"
      })),
      ...tasks.filter(t => t.status !== "Done" && t.due === today()).map(t => ({
        title: `Due today: ${t.title}`, description: "This task is scheduled for today.", type: "warning"
      })),
      ...tasks.filter(t => t.status === "Done").slice(0, 5).map(t => ({
        title: `Completed: ${t.title}`, description: "Task marked as completed.", type: "success"
      }))
    ];

    return (
      <>
        <PageHeader title="Notifications" subtitle="Important updates from your workspace." />
        <section className="panel notification-panel">
          <div className="section-heading">
            <h2>Activity and reminders</h2>
            <span className="muted-label">{notices.length} updates</span>
          </div>
          {notices.length ? notices.map((notice, i) => (
            <div className="notification-item" key={i}>
              <span className={`notification-symbol ${notice.type}`}>
                {notice.type === "danger" ? <CircleAlert size={18} /> : notice.type === "warning" ? <Clock3 size={18} /> : <Check size={18} />}
              </span>
              <div><strong>{notice.title}</strong><p>{notice.description}</p></div>
            </div>
          )) : <EmptyState text="You're all caught up. No notifications." />}
          <p className="helper-text">These are in-app reminders based on your task dates and statuses.</p>
        </section>
      </>
    );
  }

  function ProfilePage() {
    return (
      <>
        <PageHeader title="Profile" subtitle="Your personal workspace overview." />
        <section className="panel profile-panel">
          <div className="profile-avatar">N</div>
          <div><h2>NENEXA User</h2><p className="muted-label">Personal workspace</p></div>
        </section>
        <div className="stats-grid">
          <div className="stat-card"><span>Total tasks</span><strong>{tasks.length}</strong></div>
          <div className="stat-card"><span>Completed</span><strong>{completed}</strong></div>
          <div className="stat-card"><span>Categories</span><strong>{categories.length}</strong></div>
          <div className="stat-card"><span>Completion</span><strong>{completionRate}%</strong></div>
        </div>
        <section className="panel">
          <span className="eyebrow">ABOUT NENEXA</span>
          <h2>Your softer productivity space.</h2>
          <p className="muted-label">A thoughtfully organised workspace for tasks, planning and progress.</p>
        </section>
      </>
    );
  }

  function SettingsPage() {
    return (
      <>
        <PageHeader title="Settings" subtitle="Make your workspace feel like yours." />
        <section className="panel settings-panel">
          <div className="setting-row">
            <div className="setting-icon"><Moon size={19} /></div>
            <div className="setting-copy"><strong>Dark appearance</strong><small>Switch between light and dark themes.</small></div>
            <button className={`switch ${dark ? "on" : ""}`} onClick={() => setDark(!dark)} aria-label="Toggle dark theme"><span /></button>
          </div>
          <div className="setting-row">
            <div className="setting-icon"><Download size={19} /></div>
            <div className="setting-copy"><strong>Export your tasks</strong><small>Download all your task data as a JSON file.</small></div>
            <button className="secondary-btn" onClick={exportTasks}>Export <Download size={15} /></button>
          </div>
          <div className="setting-row">
            <div className="setting-icon"><Command size={19} /></div>
            <div className="setting-copy"><strong>Keyboard shortcuts</strong><small>Use shortcuts to navigate faster.</small></div>
          </div>
          <div className="shortcut-list">
            <span><kbd>N</kbd> New task</span>
            <span><kbd>⌘</kbd> + <kbd>K</kbd> Search</span>
            <span><kbd>Esc</kbd> Close modal</span>
          </div>
        </section>
        <section className="panel danger-zone">
          <span className="eyebrow">DATA MANAGEMENT</span>
          <h2>Reset workspace</h2>
          <p className="muted-label">This permanently removes tasks and restores the sample data.</p>
          <button className="danger-btn" onClick={() => {
            if (window.confirm("Reset all tasks to sample data?")) {
              setTasks(initialTasks);
              notify("Workspace reset");
            }
          }}>Reset tasks</button>
        </section>
      </>
    );
  }

  function PageHeader({ title, subtitle, action }) {
    return (
      <div className="welcome-row page-heading">
        <div><div className="eyebrow">NENEXA WORKSPACE</div><h1>{title}</h1><p className="subheading">{subtitle}</p></div>
        {action && <button className="primary-btn" onClick={action}><Plus size={17} /> Create task</button>}
      </div>
    );
  }

  function EmptyState({ text }) {
    return <div className="empty-state"><ListTodo size={27} /><p>{text}</p></div>;
  }

  const pageContent = {
    Dashboard: <Dashboard />,
    Tasks: <TasksPage />,
    Calendar: <CalendarPage />,
    "Kanban Board": <KanbanPage />,
    Analytics: <AnalyticsPage />,
    Categories: <CategoriesPage />,
    Notifications: <NotificationsPage />,
    Profile: <ProfilePage />,
    Settings: <SettingsPage />
  };

  return (
    <div className={`app-shell ${dark ? "dark-theme" : ""}`}>
      <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">N.</div>
          <div><strong>NENEXA</strong><small>PRODUCTIVITY STUDIO</small></div>
          <button className="icon-btn mobile-close" onClick={() => setMobileMenu(false)}><X /></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <nav className="side-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => changePage(item.id)}
              className={`nav-link ${page === item.id ? "active" : ""}`}
            >
              <item.icon size={18} strokeWidth={1.8} />
              <span>{item.id}</span>
              {item.id === "Notifications" && overdue > 0 && <i className="nav-badge">{overdue}</i>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <Sparkles size={17} />
            <strong>Make space for progress.</strong>
            <small>Small steps, meaningful days.</small>
          </div>
          <div className="sidebar-user">
            <div className="user-avatar">N</div>
            <div><strong>NENEXA User</strong><small>Personal account</small></div>
          </div>
        </div>
      </aside>

      {mobileMenu && <div className="mobile-overlay" onClick={() => setMobileMenu(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-trigger" onClick={() => setMobileMenu(true)}><Menu /></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div>
          <div className="topbar-actions">
            <div className="global-search">
              <Search size={16} />
              <input id="global-search" placeholder="Search anything..." value={search} onChange={e => setSearch(e.target.value)} />
              <kbd>⌘ K</kbd>
            </div>
            <button className="icon-btn theme-btn" onClick={() => setDark(!dark)} title="Toggle theme">
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="top-avatar" onClick={() => changePage("Profile")}>N</button>
          </div>
        </header>

        <div className="page-content" key={page}>
          {pageContent[page]}
        </div>

        <footer className="app-footer">
          <span>© 2027 NENEXA</span>
          <span>Thoughtfully made for better days.</span>
        </footer>
      </main>

      {modal && (
        <div className="modal-backdrop" onMouseDown={e => {
          if (e.target === e.currentTarget) setModal(false);
        }}>
          <form className="task-modal" onSubmit={saveTask}>
            <div className="modal-header">
              <div><span className="eyebrow">TASK MANAGEMENT</span><h2>{editing !== null ? "Edit task" : "Create a task"}</h2></div>
              <button type="button" className="icon-btn" onClick={() => setModal(false)}><X /></button>
            </div>

            <label>Task title *</label>
            <input autoFocus required placeholder="What needs to be done?" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />

            <label>Description</label>
            <textarea rows="3" placeholder="Add a little more detail..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />

            <div className="form-two-col">
              <div><label>Category</label><select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>{categories.map(c => <option key={c.name}>{c.name}</option>)}</select></div>
              <div><label>Priority</label><select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}><option>Low</option><option>Medium</option><option>High</option></select></div>
              <div><label>Status</label><select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option>Todo</option><option>In Progress</option><option>Done</option></select></div>
              <div><label>Due date</label><input type="date" value={form.due} onChange={e => setForm({ ...form, due: e.target.value })} /></div>
            </div>

            <div className="modal-actions">
              <button type="button" className="secondary-btn" onClick={() => setModal(false)}>Cancel</button>
              <button className="primary-btn"><Check size={16} /> {editing !== null ? "Save changes" : "Create task"}</button>
            </div>
          </form>
        </div>
      )}

      {toast && <div className="toast"><Check size={17} /> {toast}</div>}
    </div>
  );
}

export default App;
