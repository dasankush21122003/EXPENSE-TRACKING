import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GlobalStyle } from './styles/GlobalStyle';
import { BrowserRouter as Router } from 'react-router-dom';
import { GlobalProvider } from './context/globalContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <GlobalProvider> {/* Global state comes first */}
      <Router>       {/* Then Router to enable route handling */}
        <GlobalStyle />
        <App />
      </Router>
    </GlobalProvider>
  </React.StrictMode>
);
