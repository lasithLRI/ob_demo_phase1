import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import MyThemeProvider from './MyThemeProvider.tsx'


createRoot(document.getElementById('root')!).render(
  <MyThemeProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </MyThemeProvider>

)
