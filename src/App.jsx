import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Booking from './pages/Booking'
/* Component being usedo on main.jsx */

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path = '/Home' element={<Home />} />
        <Route path = '/Book' element={<Booking />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
