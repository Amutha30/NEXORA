import React from 'react';

export default function Sidebar({ collapsed, onGamesClick }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <ul>
        <li>Dashboard</li>
        <li onClick={onGamesClick} style={{ cursor: 'pointer' }}>
          Games
        </li>
        {/* Add other menu items here */}
      </ul>
    </aside>
  );
}
