import React from 'react';
import LicenseManager from './components/LicenseManager';

const App: React.FC = () => {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <LicenseManager />
    </div>
  );
};

export default App;
