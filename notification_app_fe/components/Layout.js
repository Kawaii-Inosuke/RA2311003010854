import React from 'react';
import Link from 'next/link';

const Layout = ({ children, title }) => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <div style={{ borderBottom: '1px solid #000', marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
        <h2>Notifications</h2>
        <div>
          <Link href="/"><button>Priority</button></Link>
          <Link href="/all"><button>All</button></Link>
        </div>
      </div>
      <h3>{title}</h3>
      {children}
    </div>
  );
};

export default Layout;
