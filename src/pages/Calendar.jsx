
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CalendarDays,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const formatDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

export default function Calendar({ tasks = [], onAdd }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(formatDate(new Date()));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const changeMonth = (direction) => {
    setCurrentDate(new Date(year, month + direction, 1));
  };

  const selectedTasks = tasks.filter(
    (task) => task.dueDate === selectedDate
  );

  const today = formatDate(new Date());

  return (
    <div className="calendar-page">
      <section className="calendar-heading">
        <div>
          <span className="eyebrow">PLAN WITH CLARITY</span>
          <h1>Your calendar.</h1>
          <p>Every important thing, in its own time.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => onAdd(selectedDate)}
        >
          <Plus size={17} /> Add task
        </button>
      </section>

      <div className="calendar-layout">
        <section className="panel calendar-panel">
          <div className="calendar-toolbar">
            <div>
              <span className="eyebrow">MONTHLY OVERVIEW</span>
              <h2>{monthName}</h2>
            </div>

            <div className="calendar-navigation">
              <button
                className="icon-button"
                onClick={() => changeMonth(-1)}
                aria-label="Previous month"
              >
                <ChevronLeft size={19} />
              </button>

              <button
                className="icon-button"
                onClick={() => changeMonth(1)}
                aria-label="Next month"
              >
                <ChevronRight size={19} />
              </button>
            </div>
          </div>

          <div className="calendar-weekdays">
            {weekdays.map((day) => (
              <div key={day}>{day}</div>
            ))}
          </div>

          <div className="calendar-days">
            {Array.from({ length: firstDay }, (_, i) => (
              <div className="calendar-empty" key={`empty-${i}`} />
            ))}

            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = i + 1;
              const date = formatDate(new Date(year, month, day));

              const dayTasks = tasks.filter(
                (task) => task.dueDate === date
              );

              const isSelected = selectedDate === date;
              const isToday = today === date;

              return (
                <button
                  key={date}
                  className={[
                    "calendar-day",
                    isSelected ? "selected" : "",
                    isToday ? "today" : "",
                  ].join(" ")}
                  onClick={() => setSelectedDate(date)}
                >
                  <span className="calendar-day-number">{day}</span>

                  {dayTasks.length > 0 && (
                    <span className="calendar-indicators">
                      {dayTasks.slice(0, 3).map((task) => (
                        <span
                          key={task.id}
                          className={
                            task.status === "Completed"
                              ? "calendar-dot completed"
                              : "calendar-dot"
                          }
                        />
                      ))}
                    </span>
                  )}

                  {dayTasks.length > 0 && (
                    <span className="calendar-task-count">
                      {dayTasks.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="calendar-legend">
            <span><i /> Pending task</span>
            <span><i className="done-dot" /> Completed task</span>
          </div>
        </section>

        <aside className="panel calendar-agenda">
          <div className="agenda-heading">
            <div>
              <span className="eyebrow">YOUR SCHEDULE</span>
              <h2>Daily agenda</h2>
            </div>
            <CalendarDays size={21} />
          </div>

          <div className="selected-date">
            <span>SELECTED DATE</span>
            <h3>
              {new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
                "en-US",
                {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                }
              )}
            </h3>
          </div>

          {selectedTasks.length > 0 ? (
            <div className="agenda-list">
              {selectedTasks.map((task) => (
                <article className="agenda-task" key={task.id}>
                  <div className="agenda-task-icon">
                    {task.status === "Completed" ? (
                      <CheckCircle2 size={18} />
                    ) : (
                      <Clock3 size={18} />
                    )}
                  </div>

                  <div className="agenda-task-info">
                    <strong>{task.title}</strong>
                    <span>{task.status}</span>
                    <span className={`priority ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="agenda-empty">
              <CalendarDays size={28} />
              <h3>A little room to breathe.</h3>
              <p>No tasks scheduled for this date.</p>
            </div>
          )}

          <button
            className="secondary-button agenda-add"
            onClick={() => onAdd(selectedDate)}
          >
            <Plus size={16} /> Schedule a task
          </button>
        </aside>
      </div>
    </div>
  );
}
