// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import Courses from './pages/Courses';
import CourseDetails from './pages/CourseDetails';
import LessonView from './pages/LessonView';
import Profile from './pages/Profile';
import Login from './pages/Login';
import PrivateRoute from './components/PrivateRoute';
import './App.css'; // import styles

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        {/* Fixed navbar */}
        <header className="navbar">
          <div className="logo">My LMS</div>
          <nav className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/profile">Profile</Link>
            <Link to="/login">Login</Link>
          </nav>
        </header>

        {/* Main content container */}
        <main className="container">
          <Routes>
            {/* Home page */}
            <Route
              path="/"
              element={
                <div className="home-page">
                  <h1>Welcome to My LMS</h1>
                  <p>Explore courses, learn new skills, and manage your profile.</p>
                </div>
              }
            />

            {/* Courses list */}
            <Route path="/courses" element={<Courses />} />

            {/* Nested course details + lessons */}
            <Route path="/courses/:courseId" element={<CourseDetails />}>
              <Route path="lessons/:lessonId" element={<LessonView />} />
            </Route>

            {/* Profile (protected) */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />

            {/* Login page */}
            <Route path="/login" element={<Login />} />

            {/* 404 fallback */}
            <Route path="*" element={<h2>404 - Page Not Found</h2>} />
          </Routes>
        </main>
      </BrowserRouter>
    </UserProvider>
  );
}
