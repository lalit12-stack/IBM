import { BrowserRouter, Routes, Route } from "react-router-dom";

// ===== PUBLIC PAGES =====
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";
import Maldives from "../pages/Maldives/Maldives";
import Service from "../pages/Service/Service";
import Booking from "../pages/Booking/Booking";
import BookingList from "../pages/Booking/BookingList";

// ===== AUTH =====
import Login from "../pages/Login/Login";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";

// ===== ADMIN =====
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminRoute from "./AdminRoute";

import DashboardHome from "../pages/Admin/DashboardHome";
import Patients from "../pages/Admin/Patients";
import Doctors from "../pages/Admin/Doctors";
import Users from "../pages/Admin/Users";
import Billings from "../pages/Admin/Billings";
import Support from "../pages/Admin/Support";
import EditPage from "../pages/Admin/EditPage";

// ===== SERVICES =====
import CorporateProgram from "../Services/Corporate_program";
import School_program from "../Services/School_program";
import Phychological from "../Services/Phychological";
import Indivisual_therapy from "../Services/Indivisual_therapy";
import Group_therapy from "../Services/Group_therapy";
import Parental_training from "../Services/Parental_training";
import Family_therapy from "../Services/Family_therapy";
import Clinic_service from "../Services/Clinic_service";

// ===== LAYOUT =====
import PublicLayout from "../layouts/PublicLayout";

const Routers = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 AUTH ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        {/* 🔐 ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="patients" element={<Patients />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="users" element={<Users />} />
          <Route path="billing" element={<Billings />} />
          <Route path="support" element={<Support />} />

          {/* CMS EDIT */}
          <Route path="edit/home" element={<EditPage page="home" />} />
          <Route path="edit/about" element={<EditPage page="about" />} />
          <Route path="edit/service" element={<EditPage page="service" />} />
        </Route>

        {/* 🌍 PUBLIC WEBSITE */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="maldives" element={<Maldives />} />
          <Route path="service" element={<Service />} />

          {/* SERVICES */}
          <Route path="corporate_program" element={<CorporateProgram />} />
          <Route path="schoolProgram" element={<School_program />} />
          <Route path="phychological" element={<Phychological />} />
          <Route path="indivisual" element={<Indivisual_therapy />} />
          <Route path="grouptherapy" element={<Group_therapy />} />
          <Route path="parentaltherapy" element={<Parental_training />} />
          <Route path="family_therapy" element={<Family_therapy />} />
          <Route path="clinic_services" element={<Clinic_service />} />

          <Route path="booking" element={<Booking />} />
          <Route path="bookings" element={<BookingList />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default Routers;