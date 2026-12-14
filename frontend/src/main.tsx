import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/main.scss"
import App from './App.tsx'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Home from './routes/Home.tsx'
import About from './routes/About.tsx'
import Encuentranos from './routes/Encuentranos.tsx'
import Contacto from './routes/Contacto.tsx'
import TerminosCondiciones from './routes/TerminosCondiciones.tsx'
import Acceso from './routes/Acceso.tsx'
import SociaDetail from './routes/SociaDetail.tsx'
import NotFound from './routes/NotFound.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <BrowserRouter>
  <Routes>
    <Route element={<App/>}>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/asociacion" element={<About/>}></Route>
      <Route path="/socias" element={<Encuentranos/>}></Route>
      <Route path="/socias/:sociaId" element={<SociaDetail/>}></Route>
      <Route path="/contacto" element={<Contacto/>}></Route>
      <Route path="/terminos-condiciones" element={<TerminosCondiciones/>}></Route>
      <Route path="/acceso" element={<Acceso key="acceso" variant="acceso"/>}></Route>
      <Route path="/registro" element={<Acceso key="registro" variant="registro"/>}></Route>
      <Route path="/quienes-somos" element={<Navigate to="/asociacion" replace/>}></Route>
      <Route path="/condiciones" element={<Navigate to="/terminos-condiciones" replace/>}></Route>
      <Route path="*" element={<NotFound/>}></Route>
    </Route>
  </Routes>
  </BrowserRouter>
  </StrictMode>
)
