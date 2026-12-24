import '@fontsource/noto-sans-ethiopic/ethiopic-500.css'
import '@fontsource/noto-sans-ethiopic/ethiopic-900.css'
import '@fontsource/noto-sans-ethiopic/latin-500.css'
import '@fontsource/noto-sans-ethiopic/latin-900.css'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('index.html is missing the #root element')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
