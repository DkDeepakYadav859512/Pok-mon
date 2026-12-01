import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import PokemonProvider from './Context/PokemonContext.jsx'

createRoot(document.getElementById('root')).render(
  <PokemonProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter> 
  </PokemonProvider> 
)
