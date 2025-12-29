import React from "react"
import ReactDom from 'react-dom/client';
import App from "./App"
import './index.css'
import { BrowserRouter } from 'react-router-dom'

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <BrowserRouter>

    <div className="dark bg-slate-900 dark:text-white">
      <App />
    </div>
  </BrowserRouter>
  </React.StrictMode>
  
);
