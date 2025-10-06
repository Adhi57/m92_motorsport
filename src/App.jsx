import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import { Schedule } from "./pages/Schedule"
import { Shop } from "./pages/Shop"
import { Drivers } from "./pages/Drivers"
import { NotFound } from "./pages/NotFound"

function App() {

  return (
    <><BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
