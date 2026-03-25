import { useEffect, useState } from "react";
import axios from "axios";

const DashboardHome = () => {
  const [stats, setStats] = useState({
    bookings: 0,
    messages: 0,
  });

  useEffect(() => {
  const fetchDashboard = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/dashboard"
      );
      setStats(res.data);
    } catch (error) {
      console.error("Dashboard API error", error);
    }
  };

  fetchDashboard();
}, []);

  return (
    <>
      <h1>Dashboard Overview</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Bookings</h3>
          <p>{stats.bookings}</p>
        </div>

        <div className="card">
          <h3>Total Messages</h3>
          <p>{stats.messages}</p>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;