import './App.css'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { Footer } from './components/footer/Footer'
import Header from './components/header/Header'

function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <Header></Header>
      <main>
        <Outlet />
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  )
}

export default App
