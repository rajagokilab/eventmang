// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <h1>Welcome to Event Management System</h1>
      <p>Explore upcoming events and manage your participation.</p>
      <Link to="/events">View Events</Link>
    </div>
  );
}

export default Home;
