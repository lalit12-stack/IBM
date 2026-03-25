import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <aside className="sidebar">
      <h2>DearMinds Admin</h2>

      <NavLink to="/admin" end>Dashboard</NavLink>
      <NavLink to="/admin/home">Home Page</NavLink>
      <NavLink to="/admin/about">About Page</NavLink>
      <NavLink to="/admin/services">Services</NavLink>
      <NavLink to="/admin/subservices">Subservices</NavLink>
      <NavLink to="/admin/maldives">Maldives</NavLink>
      <NavLink to="/admin/contact">Contact</NavLink>
      <NavLink to="/admin/testimonials">Testimonials</NavLink>
      <NavLink to="/admin/settings">Settings</NavLink>
      <NavLink to="/admin/users">Users</NavLink>

      <button onClick={logout}>Logout</button>
    </aside>
  );
};

export default Sidebar;