import { useState, useEffect } from 'react';

export default function useFetchEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API fetch
    setTimeout(() => {
      setEvents([
        { id: 'e1', name: 'React Conference', date: '2025-10-15', location: 'New York' },
        { id: 'e2', name: 'Vue Summit', date: '2025-11-01', location: 'San Francisco' },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return { events, loading };
}
