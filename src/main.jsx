import React from 'react'
import ReactDOM from 'react-dom/client'
import { FlagProvider } from '@unleash/proxy-client-react'
import App from './App.jsx'
import './App.css'

const config = {
    url: import.meta.env.VITE_UNLEASH_URL,
    clientKey: import.meta.env.VITE_UNLEASH_CLIENT_KEY,
    refreshInterval: 2, // Seconds
    appName: import.meta.env.VITE_UNLEASH_APP_NAME,
}

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <FlagProvider config={config}>
            <App />
        </FlagProvider>
    </React.StrictMode>,
)