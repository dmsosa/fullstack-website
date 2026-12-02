import './App.css'
import { Outlet } from 'react-router'
import { Footer } from './components/footer/Footer'
import Navbar from './components/header/Navbar'

function App() {

  return (
    <>
      <header>
        <Navbar />
      </header>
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
