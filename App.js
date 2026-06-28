import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

/* ===== Mock Data (Initial State) ===== */
import { eventsData } from "./FinalProject/webpages/student/mockData";

/* ===== Student Pages ===== */
import StudentCalendar from "./FinalProject/webpages/student/StudentCalendar";
import EventDetails from "./FinalProject/webpages/student/EventDetails";
import MyEvents from "./FinalProject/webpages/student/MyEvents";
import Notifications from "./FinalProject/webpages/student/Notifications";
import StudentProfile from "./FinalProject/webpages/student/StudentProfile";
import EventRegistration from "./FinalProject/webpages/student/EventRegistration";
import ConfirmRegistration from "./FinalProject/webpages/student/ConfirmRegistration";

/* ===== Admin Pages ===== */
import AdminLogin from "./FinalProject/webpages/admin/AdminLogin";
import AdminDashboard from "./FinalProject/webpages/admin/AdminDashboard";
import CreateEvent from "./FinalProject/webpages/admin/CreateEvent";
import EditEvent from "./FinalProject/webpages/admin/EditEvent";
import PendingOffers from './FinalProject/webpages/admin/PendingOffers';
import SettingsPage from './FinalProject/webpages/admin/SettingsPage';

/* ===== Authentication Guard ===== */
// Updated logic: This only protects the internal dashboard pages.
const ProtectedAdminRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
};

function App() {
  const [allEvents, setAllEvents] = useState(() => {
    const savedEvents = localStorage.getItem("smc_placement_events");
    return savedEvents ? JSON.parse(savedEvents) : eventsData;
  });

  useEffect(() => {
    localStorage.setItem("smc_placement_events", JSON.stringify(allEvents));
  }, [allEvents]);

  /* --- HANDLERS --- */

  const addEvent = (newEvent) => {
    const eventWithId = {
      ...newEvent,
      id: newEvent.id || Date.now(),
      type: newEvent.type || 'Placement'
    };
    setAllEvents((prev) => [...prev, eventWithId]);
  };

  const updateEvent = (updatedEvent) => {
    setAllEvents((prev) => 
      prev.map((ev) => (Number(ev.id) === Number(updatedEvent.id) ? updatedEvent : ev))
    );
  };

  const deleteEvent = (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setAllEvents((prev) => prev.filter((ev) => Number(ev.id) !== Number(eventId)));
    }
  };

  // NEW: Logout handler to be passed to Admin components if needed
  const handleLogout = () => {
    localStorage.removeItem('isAdminAuthenticated');
    window.location.href = "/admin/login";
  };

  return (
    <Routes>
      {/* STUDENT ROUTES */}
      <Route path="/" element={<StudentCalendar events={allEvents} />} />
      <Route path="/student/calendar" element={<StudentCalendar events={allEvents} />} />
      <Route path="/student/event/:id" element={<EventDetails events={allEvents} />} />
      <Route path="/student/register/:id" element={<EventRegistration events={allEvents} />} />
      <Route path="/student/my-events" element={<MyEvents />} />
      <Route path="/student/notifications" element={<Notifications />} />
      <Route path="/student/profile" element={<StudentProfile />} />
      <Route path="/student/register/:id" element={<ConfirmRegistration />} />
      {/* ADMIN ROUTES */}
      {/* Public Login Page */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Routes - Only accessible if isAdminAuthenticated is true */}
      <Route path="/admin/dashboard" element={
        <ProtectedAdminRoute>
          <AdminDashboard events={allEvents} deleteEvent={deleteEvent} onLogout={handleLogout} />
        </ProtectedAdminRoute>
      } />

      <Route path="/admin/create-event" element={
        <ProtectedAdminRoute>
          <CreateEvent addEvent={addEvent} />
        </ProtectedAdminRoute>
      } />

      <Route path="/admin/edit-event/:id" element={
        <ProtectedAdminRoute>
          <EditEvent 
            events={allEvents} 
            updateEvent={updateEvent} 
            deleteEvent={deleteEvent} 
          />
        </ProtectedAdminRoute>
      } />

      <Route path="/admin/settings" element={
        <ProtectedAdminRoute>
          <SettingsPage />
        </ProtectedAdminRoute>
      } />

      <Route path="/admin/pending-offers" element={
        <ProtectedAdminRoute>
          <PendingOffers />
        </ProtectedAdminRoute>
      } />

      {/* Catch-all Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;