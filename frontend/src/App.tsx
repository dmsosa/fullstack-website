import './App.css'
import { Outlet } from 'react-router'
import { Footer } from './components/footer/Footer'
import DsNavbar from './components/header/Navbar'

function App() {

  return (
    <>
      <header id='header' className='header'>
        <DsNavbar />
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
