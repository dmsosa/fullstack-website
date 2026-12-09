import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/main.scss"
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './routes/Home.tsx'
import About from './routes/About.tsx'
import Encuentranos from './routes/Encuentranos.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>  
  <Routes>
    <Route element={<App/>}>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/asociacion" element={<About/>}></Route>
      <Route path="/encuentranos" element={<Encuentranos/>}></Route>
      <Route path="/contacto" element={<Encuentranos/>}></Route>
      <Route path="/condiciones" element={<Encuentranos/>}></Route>
    </Route>
  </Routes>
  </BrowserRouter>
  </StrictMode>
)
