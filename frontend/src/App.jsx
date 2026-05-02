import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filterType, setFilterType] = useState("All");
  const [sortOrder, setSortOrder] = useState("latest");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/api/notifications")
      .then((response) => {
        setNotifications(response.data.notifications || []);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load notifications");
        setLoading(false);
      });
  }, []);

  const filteredNotifications = notifications
    .filter((notification) => {
      if (filterType === "All") {
        return true;
      }

      return notification.Type === filterType;
    })
    .sort((a, b) => {
      if (sortOrder === "latest") {
        return new Date(b.Timestamp) - new Date(a.Timestamp);
      }

      return new Date(a.Timestamp) - new Date(b.Timestamp);
    });

  return (
    <div className="app">
      <header>
        <h1>Campus Notifications</h1>
        <p>View important placement, event and result updates in one place.</p>
      </header>

      <div className="controls">
        <div className="filter-buttons">
          {["All", "Placement", "Event", "Result"].map((type) => (
            <button
              key={type}
              className={filterType === type ? "active" : ""}
              onClick={() => setFilterType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="latest">Latest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      {loading && <p className="message">Loading notifications...</p>}
      {error && <p className="error">{error}</p>}

      <div className="notification-list">
        {filteredNotifications.map((notification) => (
          <div className="notification-card" key={notification.ID}>
            <div className="top-row">
              <span className="type">{notification.Type}</span>
              <span className="time">{notification.Timestamp}</span>
            </div>
            <p>{notification.Message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
