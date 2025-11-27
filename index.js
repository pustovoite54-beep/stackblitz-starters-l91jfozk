import React from 'react';
import { createRoot } from 'react-dom/client';

function App() {
  return (
    <div style={{ backgroundColor: 'blue', height: '50px' }}>
      <p style={{ color: 'gold' }}> React is cool </p>
    </div>
  );
}

const root = createRoot(document.getElementById('app'));
root.render(<App />);
