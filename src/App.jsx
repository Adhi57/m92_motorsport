import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import { Schedule } from "./pages/Schedule"
import { NotFound } from "./pages/NotFound"

function App() {

  return (
    <><BrowserRouter>
      <Routes>
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
