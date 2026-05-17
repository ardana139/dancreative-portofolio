import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import SerdosVideo from './pages/SerdosVideo'

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0B0906] text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<SerdosVideo />} />
        <Route path="/sertifikasi-dosen" element={<SerdosVideo />} />
        <Route path="/creative-studio" element={<Home />} />
      </Routes>
      <Footer />
    </main>
  )
}

export default App
