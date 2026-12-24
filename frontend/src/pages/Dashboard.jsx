import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

function Dashboard() {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    getDashboard().then(setData);
  }, []);

  return (
    <div>
      <h1>Campus Complaint Dashboard</h1>

      <h3>Total Complaints: {data.total}</h3>

      <h3>Pending: {data.pending}</h3>

      <h3>In Progress: {data.inProgress}</h3>

      <h3>Resolved: {data.resolved}</h3>
    </div>
  );
}

export default Dashboard;
