import React from 'react';
import useFetchEvents from '../hooks/useFetchEvents';
import EventCard from '../components/EventCard';

export default function Events() {
  const { events, loading } = useFetchEvents();

  if (loading) return <p>Loading events...</p>;

  return (
    <div>
      <h2>Upcoming Events</h2>
      {events.map(event => (
        <EventCard key={event.id} event={event} />
      ))}
    </div>
  );
}
