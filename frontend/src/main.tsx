import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css";
import App from './App.tsx'
import { UserProgressProvider } from "./context/UserProgressContext";

createRoot(document.getElementById('root')!).render(
 <StrictMode>
  <UserProgressProvider>
    <App />
  </UserProgressProvider>
</StrictMode>,
)
