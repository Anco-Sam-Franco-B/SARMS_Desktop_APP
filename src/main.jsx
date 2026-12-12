import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { ToastProvider } from "./context/ToastContext";
import { HashRouter } from 'react-router-dom';
import { AuthProvider } from "./context/AuthContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BrowserRouter> */}
     <HashRouter>
      <ToastProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ToastProvider>
     </HashRouter>
    {/* </BrowserRouter> */}
    
  </StrictMode>,
)
