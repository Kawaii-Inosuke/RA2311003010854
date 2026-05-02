import React, { useState, useEffect } from 'react';

const NotificationList = ({ notifications, loading }) => {
  const [viewed, setViewed] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('viewed');
    if (saved) setViewed(JSON.parse(saved));
  }, []);

  const markRead = (id) => {
    if (!viewed.includes(id)) {
      const updated = [...viewed, id];
      setViewed(updated);
      localStorage.setItem('viewed', JSON.stringify(updated));
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ border: '1px solid #000' }}>
      {notifications.map((n) => (
        <div 
          key={n.ID} 
          onClick={() => markRead(n.ID)}
          style={{ 
            padding: '10px', 
            borderBottom: '1px solid #eee',
            backgroundColor: viewed.includes(n.ID) ? '#fff' : '#eee',
            cursor: 'pointer'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <b style={{ textDecoration: viewed.includes(n.ID) ? 'none' : 'underline' }}>{n.Message}</b>
            <small>{n.Type}</small>
          </div>
          <small>{n.Timestamp}</small>
        </div>
      ))}
    </div>
  );
};

export default NotificationList;
