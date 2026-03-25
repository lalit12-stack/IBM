import { Outlet, NavLink } from "react-router-dom";
import {
  FaBell,
  FaEnvelope,
  FaChartLine,
  FaUserInjured,
  FaUsers,
  FaCalendarCheck,
  FaFileInvoice,
  FaHeadset,
} from "react-icons/fa";

import { FaUserDoctor } from "react-icons/fa6"; // ✅ FIX

const AdminDashboard = () => {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <>
      {/* ===== HEADER ===== */}
      <header className="header">
        <div className="header-left">
          <img src="/logo.png" alt="logo" className="logo" />
          <span className="logo-text">Medical Dashboard</span>
        </div>

        <div className="header-right">
          <FaBell />
          <FaEnvelope />
          <div className="profile">
            <img src="/profile.jpg" alt="profile" />
            <span>Admin</span>
          </div>
        </div>
      </header>

      {/* ===== MAIN LAYOUT ===== */}
      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <ul>
            <li>
              <NavLink to="/admin">
                <FaChartLine /> Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/patients">
                <FaUserInjured /> Patient Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/doctors">
                <FaUserDoctor /> Doctors
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/users">
                <FaUsers /> Patients
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/appointments">
                <FaCalendarCheck /> Appointments
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/billing">
                <FaFileInvoice /> Billing
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin/support">
                <FaHeadset /> Support
              </NavLink>
            </li>
          </ul>

          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="content">
          <Outlet />
        </main>
      </div>
    </>
  );
};

export default AdminDashboard;