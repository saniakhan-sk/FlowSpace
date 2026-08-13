import { useState } from "react";
import Login from "./login";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  const handleLogin = (name) => {
    setUserName(name);
    setLoggedIn(true);
  };

  const handleLogout = () => {
    setLoggedIn(false);
    setUserName("");
  };

  // LOGIN PAGE
  if (!loggedIn) {
    return <Login onSuccess={handleLogin} />;
  }

  // DASHBOARD
  return (
    <div className="app">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <div className="logo-icon">F</div>

          <div>
            <h2>FlowSpace</h2>
            <span>Productivity Hub</span>
          </div>
        </div>

        <nav>
          <button className="active">
            <span>🏠</span>
            Dashboard
          </button>

          <button>
            <span>✓</span>
            Tasks
          </button>

          <button>
            <span>📁</span>
            Projects
          </button>

          <button>
            <span>🎯</span>
            Goals
          </button>

          <button>
            <span>📊</span>
            Analytics
          </button>
        </nav>

        <div className="sidebar-bottom">

          <button>
            ⚙️ Settings
          </button>

          <div className="user-card">

            <div className="avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{userName}</strong>
              <small>Student</small>
            </div>

          </div>

          {/* LOGOUT */}

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </aside>


      {/* MAIN */}

      <main className="main">

        {/* TOP BAR */}

        <header className="topbar">

          <div>
            <h1>Dashboard</h1>

            <p>
              Stay organized. Stay focused. 🚀
            </p>
          </div>

          <div className="top-actions">

            <button className="icon-btn">
              🔔
            </button>

            <div className="profile-btn">

              <div className="avatar small">
                {userName.charAt(0).toUpperCase()}
              </div>

              {userName}

            </div>

          </div>

        </header>


        {/* WELCOME */}

        <section className="welcome">

          <div>

            <p className="welcome-label">
              THURSDAY, AUGUST 13
            </p>

            <h2>
              Good morning, {userName}! 👋
            </h2>

            <p>
              Here's your productivity overview for today.
            </p>

          </div>

          <button className="add-task">
            + Add Task
          </button>

        </section>


        {/* STAT CARDS */}

        <section className="stats">

          <div className="stat-card">

            <div className="stat-icon blue">
              📋
            </div>

            <div>
              <span>Total Tasks</span>
              <h3>12</h3>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon green">
              ✓
            </div>

            <div>
              <span>Completed</span>
              <h3>7</h3>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon purple">
              📈
            </div>

            <div>
              <span>Progress</span>
              <h3>68%</h3>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon orange">
              🔥
            </div>

            <div>
              <span>Productivity Streak</span>
              <h3>5 Days</h3>
            </div>

          </div>

        </section>


        {/* MAIN DASHBOARD GRID */}

        <section className="dashboard-grid">

          {/* TASKS */}

          <div className="panel">

            <div className="panel-header">

              <div>
                <h3>Today's Tasks</h3>

                <p>
                  5 tasks remaining
                </p>
              </div>

              <button>
                View All
              </button>

            </div>


            <div className="task-list">

              <div className="task">

                <button className="check">
                </button>

                <div className="task-info">

                  <strong>
                    Complete DSA assignment
                  </strong>

                  <div className="task-meta">

                    <span className="priority high">
                      High
                    </span>

                    <span>
                      Today
                    </span>

                  </div>

                </div>

                <button className="more">
                  ⋮
                </button>

              </div>


              <div className="task">

                <button className="check">
                </button>

                <div className="task-info">

                  <strong>
                    Work on hackathon project
                  </strong>

                  <div className="task-meta">

                    <span className="priority high">
                      High
                    </span>

                    <span>
                      Today
                    </span>

                  </div>

                </div>

                <button className="more">
                  ⋮
                </button>

              </div>


              <div className="task">

                <button className="check">
                </button>

                <div className="task-info">

                  <strong>
                    Review Java concepts
                  </strong>

                  <div className="task-meta">

                    <span className="priority medium">
                      Medium
                    </span>

                    <span>
                      Today
                    </span>

                  </div>

                </div>

                <button className="more">
                  ⋮
                </button>

              </div>


              <div className="task completed">

                <button className="check">
                  ✓
                </button>

                <div className="task-info">

                  <strong>
                    Practice Python
                  </strong>

                  <div className="task-meta">

                    <span className="priority low">
                      Low
                    </span>

                    <span>
                      Done
                    </span>

                  </div>

                </div>

                <button className="more">
                  ⋮
                </button>

              </div>

            </div>

          </div>


          {/* PRODUCTIVITY */}

          <div className="panel">

            <div className="panel-header">

              <div>
                <h3>Productivity</h3>
                <p>This week</p>
              </div>

              <span className="trend">
                ↑ 12%
              </span>

            </div>


            <div className="chart">

              <div className="bars">

                <div
                  className="bar"
                  style={{ height: "45%" }}
                />

                <div
                  className="bar"
                  style={{ height: "65%" }}
                />

                <div
                  className="bar"
                  style={{ height: "52%" }}
                />

                <div
                  className="bar"
                  style={{ height: "80%" }}
                />

                <div
                  className="bar active-bar"
                  style={{ height: "92%" }}
                />

                <div
                  className="bar"
                  style={{ height: "60%" }}
                />

                <div
                  className="bar"
                  style={{ height: "35%" }}
                />

              </div>

              <div className="days">

                <span>M</span>
                <span>T</span>
                <span>W</span>
                <span>T</span>
                <span>F</span>
                <span>S</span>
                <span>S</span>

              </div>

            </div>

          </div>

        </section>


        {/* BOTTOM */}

        <section className="bottom-grid">

          {/* PROJECTS */}

          <div className="panel">

            <div className="panel-header">

              <div>
                <h3>Active Projects</h3>
                <p>Your current work</p>
              </div>

              <button>
                View All
              </button>

            </div>


            <div className="project">

              <div className="project-icon pink">
                🚀
              </div>

              <div className="project-info">

                <strong>
                  FlowSpace
                </strong>

                <span>
                  Hackathon Project
                </span>

                <div className="progress-bar">
                  <div style={{ width: "68%" }} />
                </div>

              </div>

              <strong>
                68%
              </strong>

            </div>


            <div className="project">

              <div className="project-icon blue">
                💻
              </div>

              <div className="project-info">

                <strong>
                  DSA Practice
                </strong>

                <span>
                  Learning
                </span>

                <div className="progress-bar">
                  <div style={{ width: "45%" }} />
                </div>

              </div>

              <strong>
                45%
              </strong>

            </div>

          </div>


          {/* GOALS */}

          <div className="panel">

            <div className="panel-header">

              <div>
                <h3>Goals</h3>
                <p>Keep moving forward</p>
              </div>

              <button>
                +
              </button>

            </div>


            <div className="goal">

              <div className="goal-top">

                <span>
                  🏆 Master DSA
                </span>

                <strong>
                  72%
                </strong>

              </div>

              <div className="progress-bar">
                <div style={{ width: "72%" }} />
              </div>

            </div>


            <div className="goal">

              <div className="goal-top">

                <span>
                  💡 Build 5 Projects
                </span>

                <strong>
                  60%
                </strong>

              </div>

              <div className="progress-bar">
                <div style={{ width: "60%" }} />
              </div>

            </div>


            <div className="goal">

              <div className="goal-top">

                <span>
                  📚 Learn React
                </span>

                <strong>
                  35%
                </strong>

              </div>

              <div className="progress-bar">
                <div style={{ width: "35%" }} />
              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;