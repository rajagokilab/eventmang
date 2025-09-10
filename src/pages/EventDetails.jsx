// src/pages/EventDetails.jsx
import React from 'react';
import { useParams } from 'react-router-dom';

function EventDetails() {
  const { eventId } = useParams();

  return (
    <div className="event-details">
      <h2>Event Details</h2>
      <p>Event ID: {eventId}</p>
      {/* You can fetch event info based on eventId */}
    </div>
  );
}

export default EventDetails;
