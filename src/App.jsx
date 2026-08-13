import { useState } from "react";
import Login from "./login";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete DSA assignment", priority: "High", status: "Todo" },
    { id: 2, title: "Work on hackathon project", priority: "High", status: "Todo" },
    { id: 3, title: "Review Java concepts", priority: "Medium", status: "Todo" },
    { id: 4, title: "Practice Python", priority: "Low", status: "Done" },
  ]);

  const [showAddTask, setShowAddTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: "", priority: "Medium" });
  const [taskFilter, setTaskFilter] = useState("All");

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "FlowSpace",
      description: "Personal productivity workspace for managing tasks, goals and projects.",
      type: "Hackathon Project",
      progress: 68,
      icon: "🚀",
      color: "pink",
    },
    {
      id: 2,
      name: "DSA Practice",
      description: "Improving problem solving and algorithmic skills.",
      type: "Learning",
      progress: 45,
      icon: "💻",
      color: "blue",
    },
  ]);

  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({ name: "", description: "" });

  const [goals, setGoals] = useState([
    { id: 1, title: "Master DSA", progress: 72, icon: "🏆" },
    { id: 2, title: "Build 5 Projects", progress: 60, icon: "💡" },
    { id: 3, title: "Learn React", progress: 35, icon: "📚" },
  ]);

  const [showAddGoal, setShowAddGoal] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: "" });

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleLogin = (name) => {
    setUserName(name || "User");
    setLoggedIn(true);
    setActivePage("Dashboard");
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUserName("");
    setActivePage("Dashboard");
  };

  const goTo = (page) => {
    setActivePage(page);
  };

  const handleAddTask = (e) => {
    e.preventDefault();

    if (!newTask.title.trim()) return;

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        title: newTask.title.trim(),
        priority: newTask.priority,
        status: "Todo",
      },
    ]);

    setNewTask({ title: "", priority: "Medium" });
    setShowAddTask(false);
  };

  const toggleTask = (id) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Done" ? "Todo" : "Done" }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.name.trim()) return;

    setProjects((current) => [
      ...current,
      {
        id: Date.now(),
        name: newProject.name.trim(),
        description: newProject.description.trim() || "New project in progress.",
        type: "Personal Project",
        progress: 0,
        icon: "✨",
        color: "purple",
      },
    ]);

    setNewProject({ name: "", description: "" });
    setShowAddProject(false);
  };

  const handleAddGoal = (e) => {
    e.preventDefault();
    if (!newGoal.title.trim()) return;

    setGoals((current) => [
      ...current,
      {
        id: Date.now(),
        title: newGoal.title.trim(),
        progress: 0,
        icon: "🎯",
      },
    ]);

    setNewGoal({ title: "" });
    setShowAddGoal(false);
  };

  const completedTasks = tasks.filter((task) => task.status === "Done").length;
  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedTasks / tasks.length) * 100);

  const filteredTasks =
    taskFilter === "All"
      ? tasks
      : tasks.filter((task) =>
          taskFilter === "Completed"
            ? task.status === "Done"
            : task.priority === taskFilter
        );

  if (!loggedIn) {
    return <Login onSuccess={handleLogin} />;
  }

  const TaskList = ({ compact = false }) => (
    <div className={`task-list ${compact ? "compact" : ""}`}>
      {filteredTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎉</div>
          <h3>No tasks found</h3>
          <p>Add a task or change the filter.</p>
        </div>
      ) : (
        filteredTasks.map((task) => (
          <div
            className={`task ${task.status === "Done" ? "completed" : ""}`}
            key={task.id}
          >
            <button
              className="check"
              onClick={() => toggleTask(task.id)}
              aria-label={`Mark ${task.title} complete`}
            >
              {task.status === "Done" ? "✓" : ""}
            </button>

            <div className="task-info">
              <strong>{task.title}</strong>
              <div className="task-meta">
                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>
                <span>{task.status === "Done" ? "Completed" : "Today"}</span>
              </div>
            </div>

            <button
              className="delete-task"
              onClick={() => deleteTask(task.id)}
              aria-label="Delete task"
              title="Delete task"
            >
              🗑️
            </button>
          </div>
        ))
      )}
    </div>
  );

  const DashboardPage = () => (
    <>
      <section className="welcome">
        <div>
          <p className="welcome-label">THURSDAY, AUGUST 13</p>
          <h2>Good morning, {userName || "User"}! 👋</h2>
          <p>Here's your productivity overview for today.</p>
        </div>
      </section>

      <section className="stats">
        <div className="stat-card">
          <div className="stat-icon blue">📋</div>
          <div>
            <span>Total Tasks</span>
            <h3>{tasks.length}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <span>Completed</span>
            <h3>{completedTasks}</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">📈</div>
          <div>
            <span>Progress</span>
            <h3>{progress}%</h3>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">🔥</div>
          <div>
            <span>Productivity Streak</span>
            <h3>5 Days</h3>
          </div>
        </div>
      </section>
    </>
  );

  const TasksPage = () => (
    <section className="page-content">
      <div className="page-title">
        <div>
          <h2>Tasks</h2>
          <p>Plan your work and keep everything on track.</p>
        </div>
        <button className="add-task" onClick={() => setShowAddTask(true)}>
          + Add Task
        </button>
      </div>

      <div className="task-toolbar">
        <div className="filter-group">
          {["All", "High", "Medium", "Low", "Completed"].map((filter) => (
            <button
              key={filter}
              className={taskFilter === filter ? "filter active" : "filter"}
              onClick={() => setTaskFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="task-count">
          {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
        </div>
      </div>

      <div className="page-card">
        <TaskList />
      </div>
    </section>
  );

  const ProjectsPage = () => (
    <section className="page-content">
      <div className="page-title">
        <div>
          <h2>Projects</h2>
          <p>Track your current projects and progress.</p>
        </div>
        <button className="add-task" onClick={() => setShowAddProject(true)}>
          + New Project
        </button>
      </div>

      <div className="project-page-grid">
        {projects.map((project) => (
          <div className="big-project-card" key={project.id}>
            <div className="project-card-top">
              <div className={`project-icon ${project.color}`}>
                {project.icon}
              </div>
              <span className="project-type">{project.type}</span>
            </div>

            <h3>{project.name}</h3>
            <p>{project.description}</p>

            <div className="project-progress-head">
              <span>Progress</span>
              <strong>{project.progress}%</strong>
            </div>

            <div className="progress-bar">
              <div style={{ width: `${project.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const GoalsPage = () => (
    <section className="page-content">
      <div className="page-title">
        <div>
          <h2>Goals</h2>
          <p>Set meaningful goals and keep moving forward.</p>
        </div>
        <button className="add-task" onClick={() => setShowAddGoal(true)}>
          + Add Goal
        </button>
      </div>

      <div className="goals-page">
        {goals.map((goal) => (
          <div className="goal-card" key={goal.id}>
            <div className="goal-icon">{goal.icon}</div>

            <div className="goal-heading">
              <span>{goal.title}</span>
              <strong>{goal.progress}%</strong>
            </div>

            <div className="progress-bar">
              <div style={{ width: `${goal.progress}%` }} />
            </div>

            <p className="goal-status">
              {goal.progress === 100
                ? "Completed 🎉"
                : goal.progress === 0
                ? "Not started"
                : "In progress"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );

  const AnalyticsPage = () => (
    <section className="page-content">
      <div className="page-title">
        <div>
          <h2>Analytics</h2>
          <p>See how consistently you're getting things done.</p>
        </div>
        <span className="trend">↑ 12% this week</span>
      </div>

      <div className="analytics-cards">
        <div className="analytics-card">
          <span>Tasks Completed</span>
          <h2>{completedTasks}</h2>
          <p>Keep going!</p>
        </div>

        <div className="analytics-card">
          <span>Completion Rate</span>
          <h2>{progress}%</h2>
          <p>Based on your tasks</p>
        </div>

        <div className="analytics-card">
          <span>Total Tasks</span>
          <h2>{tasks.length}</h2>
          <p>Across your workspace</p>
        </div>
      </div>

      <div className="page-card analytics-chart">
        <div className="chart-heading">
          <div>
            <h3>Weekly Productivity</h3>
            <p>Your activity across the week</p>
          </div>
        </div>

        <div className="big-bars">
          {[
            ["M", 45],
            ["T", 65],
            ["W", 52],
            ["T", 80],
            ["F", 92],
            ["S", 60],
            ["S", 35],
          ].map(([day, height], index) => (
            <div className="big-bar-column" key={`${day}-${index}`}>
              <div
                className={`big-bar ${index === 4 ? "highlight" : ""}`}
                style={{ height: `${height}%` }}
              />
              <span>{day}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const SettingsPage = () => (
    <section className="page-content">
      <div className="page-title">
        <div>
          <h2>Settings</h2>
          <p>Customize your FlowSpace experience.</p>
        </div>
      </div>

      <div className="settings-card">
        <div className="setting-row">
          <div className="setting-info">
            <div className="setting-symbol">👤</div>
            <div>
              <strong>Profile</strong>
              <p>Logged in as {userName}</p>
            </div>
          </div>
        </div>

        <div className="setting-row">
          <div className="setting-info">
            <div className="setting-symbol">🔔</div>
            <div>
              <strong>Notifications</strong>
              <p>Receive productivity reminders and updates.</p>
            </div>
          </div>

          <button
            className={`toggle ${notifications ? "on" : ""}`}
            onClick={() => setNotifications(!notifications)}
            aria-label="Toggle notifications"
          >
            <span />
          </button>
        </div>

        <div className="setting-row">
          <div className="setting-info">
            <div className="setting-symbol">🌙</div>
            <div>
              <strong>Dark mode</strong>
              <p>Switch between light and dark appearance.</p>
            </div>
          </div>

          <button
            className={`toggle ${darkMode ? "on" : ""}`}
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            <span />
          </button>
        </div>

        <div className="setting-row">
          <div className="setting-info">
            <div className="setting-symbol">🔐</div>
            <div>
              <strong>Account</strong>
              <p>Your FlowSpace account is active.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">F</div>
          <div>
            <h2>FlowSpace</h2>
            <span>Productivity Hub</span>
          </div>
        </div>

        <nav className="main-nav">
          {[
            ["Dashboard", "🏠"],
            ["Tasks", "✓"],
            ["Projects", "📁"],
            ["Goals", "🎯"],
            ["Analytics", "📊"],
          ].map(([page, icon]) => (
            <button
              key={page}
              className={activePage === page ? "active" : ""}
              onClick={() => goTo(page)}
            >
              <span>{icon}</span>
              <b>{page}</b>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={activePage === "Settings" ? "active" : ""}
            onClick={() => goTo("Settings")}
          >
            <span>⚙️</span>
            <b>Settings</b>
          </button>

          <div className="user-card">
            <div className="avatar">
              {userName.charAt(0).toUpperCase() || "U"}
            </div>
            <div>
              <strong>{userName || "User"}</strong>
              <small>Student</small>
            </div>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            <span>🚪</span>
            <b>Logout</b>
          </button>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Stay organized. Stay focused. 🚀</p>
          </div>

          <div className="top-actions">
            <button className="icon-btn" title="Notifications">
              🔔
            </button>

            <div className="profile-btn">
              <div className="avatar small">
                {userName.charAt(0).toUpperCase() || "U"}
              </div>
              <span>{userName || "User"}</span>
            </div>
          </div>
        </header>

        {activePage === "Dashboard" && <DashboardPage />}
        {activePage === "Tasks" && <TasksPage />}
        {activePage === "Projects" && <ProjectsPage />}
        {activePage === "Goals" && <GoalsPage />}
        {activePage === "Analytics" && <AnalyticsPage />}
        {activePage === "Settings" && <SettingsPage />}

        {showAddTask && (
          <div className="modal-overlay" onMouseDown={() => setShowAddTask(false)}>
            <div className="task-modal" onMouseDown={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <h2>Add New Task</h2>
                  <p>Create a task and keep moving forward.</p>
                </div>

                <button
                  className="close-modal"
                  onClick={() => setShowAddTask(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleAddTask}>
                <div className="modal-input">
                  <label>Task Name</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="e.g. Complete DSA assignment"
                    value={newTask.title}
                    onChange={(e) =>
                      setNewTask({ ...newTask, title: e.target.value })
                    }
                  />
                </div>

                <div className="modal-input">
                  <label>Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) =>
                      setNewTask({ ...newTask, priority: e.target.value })
                    }
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowAddTask(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="create-task-btn">
                    Add Task
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showAddProject && (
          <div
            className="modal-overlay"
            onMouseDown={() => setShowAddProject(false)}
          >
            <div className="task-modal" onMouseDown={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <h2>New Project</h2>
                  <p>Start something you want to build.</p>
                </div>

                <button
                  className="close-modal"
                  onClick={() => setShowAddProject(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleAddProject}>
                <div className="modal-input">
                  <label>Project Name</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="e.g. Portfolio Website"
                    value={newProject.name}
                    onChange={(e) =>
                      setNewProject({ ...newProject, name: e.target.value })
                    }
                  />
                </div>

                <div className="modal-input">
                  <label>Description</label>
                  <input
                    type="text"
                    placeholder="What is this project about?"
                    value={newProject.description}
                    onChange={(e) =>
                      setNewProject({
                        ...newProject,
                        description: e.target.value,
                      })
                    }
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowAddProject(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="create-task-btn">
                    Create Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {showAddGoal && (
          <div className="modal-overlay" onMouseDown={() => setShowAddGoal(false)}>
            <div className="task-modal" onMouseDown={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <div>
                  <h2>Add New Goal</h2>
                  <p>Choose something meaningful to work toward.</p>
                </div>

                <button
                  className="close-modal"
                  onClick={() => setShowAddGoal(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleAddGoal}>
                <div className="modal-input">
                  <label>Goal</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="e.g. Complete 50 DSA problems"
                    value={newGoal.title}
                    onChange={(e) => setNewGoal({ title: e.target.value })}
                  />
                </div>

                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowAddGoal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="create-task-btn">
                    Add Goal
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;