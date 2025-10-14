import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// PrimeReact CSS (tema + core + icons + utilitários)
import 'primereact/resources/themes/lara-light-blue/theme.css'
import 'primereact/resources/primereact.min.css'
// import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import { BrowserRouter } from "react-router-dom";

import './index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
