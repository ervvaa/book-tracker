import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { ReadingProvider } from './context/ReadingContext'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
        <StrictMode>
            <ReadingProvider>
                <App />
            </ReadingProvider>
        </StrictMode>
    </BrowserRouter>
)