import React from 'react';

export default function Layout({ children, theme, toggleTheme }) {
  return (
    <div className="layout">
      <header className="header">
        <h1>🌡️ IoT Dashboard</h1>
        <button onClick={toggleTheme} className="theme-toggle-button">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>
      <main className="main">
        {children}
      </main>
    </div>
  );
}
