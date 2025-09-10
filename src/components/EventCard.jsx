import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

export default function EventCard({ event }) {
  const { user, registerForEvent } = useContext(UserContext);
  const isRegistered = user?.events?.includes(event.id);

  return (
    <div className="event-card">
      <h3>{event.name || 'Unnamed Event'}</h3>
      <p>Date: {event.date}</p>
      <p>Location: {event.location}</p>
      {!isRegistered ? (
        <button onClick={() => registerForEvent(event.id)}>Register</button>
      ) : (
        <span>Registered</span>
      )}
      <Link to={`/events/${event.id}`}>Details</Link>
    </div>
  );
}

EventCard.defaultProps = {
  event: {
    name: 'No Event Name',
    date: 'TBD',
    location: 'TBD',
  },
};
