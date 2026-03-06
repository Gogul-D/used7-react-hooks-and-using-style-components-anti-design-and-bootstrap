// =============================================================================
// App.jsx – Root Application Component
// Sets up: BrowserRouter, PatientProvider (Context), Routes, GlobalStyles
// Imports: Bootstrap CSS, Ant Design CSS
// =============================================================================

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PatientProvider } from './context/PatientContext';
import GlobalStyles from './styles/GlobalStyles';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import PatientDetails from './pages/PatientDetails';

// Bootstrap CSS (layout & grid)
import 'bootstrap/dist/css/bootstrap.min.css';

// Ant Design CSS (tables, buttons, pagination)
import 'antd/dist/reset.css';

const App = () => {
  return (
    <BrowserRouter>
      {/* PatientProvider wraps the tree so all children can useContext */}
      <PatientProvider>
        {/* Styled-components global styles (dark theme, fonts) */}
        <GlobalStyles />

        {/* Navbar (Bootstrap layout + styled-components accent) */}
        <Navbar />

        {/* React Router – page navigation */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patient/:id" element={<PatientDetails />} />
        </Routes>
      </PatientProvider>
    </BrowserRouter>
  );
};

export default App;
