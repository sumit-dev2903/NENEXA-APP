import { useState } from "react";
import { Search, Plus, ListFilter } from "lucide-react";
import TaskCard from "../components/TaskCard";

export default function Tasks({
  tasks,
  onAdd,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "All" || task.status === status;

    const matchesPriority =
      priority === "All" || task.priority === priority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="tasks-page">
      <div className="tasks-heading">
        <div>
          <span className="eyebrow">STAY ORGANIZED</span>
          <h1>All your tasks.</h1>
          <p>Keep track of everything that matters.</p>
        </div>

        <button className="primary-button" onClick={onAdd}>
          <Plus size={17} /> Add task
        </button>
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={17} />
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="All">All statuses</option>
          <option>To Do</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="All">All priorities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          className="clear-button"
          onClick={() => {
            setSearch("");
            setStatus("All");
            setPriority("All");
          }}
        >
          Clear filters
        </button>
      </div>

      <div className="task-results">
        <span>
          <ListFilter size={16} /> {filteredTasks.length} tasks found
        </span>
      </div>

      {filteredTasks.length ? (
        <div className="task-list">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))}
        </div>
      ) : (
        <div className="panel empty-tasks">
          <h3>No tasks found</h3>
          <p>Create a task or change your search filters.</p>
          <button className="secondary-button" onClick={onAdd}>
            <Plus size={16} /> Create task
          </button>
        </div>
      )}
    </div>
  );
}