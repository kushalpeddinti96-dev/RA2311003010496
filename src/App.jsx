import { useState } from "react";
import Filters from "./components/Filters";
import NotificationList from "./components/NotificationList";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("All");

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Notification System</h1>

      <Filters setFilter={setFilter} />

      <NotificationList filter={filter} />
    </div>
  );
}

export default App;