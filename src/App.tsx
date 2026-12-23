import { BrowserRouter, Route, Routes } from "react-router"
import PageComponents from "./pages/page-components"
import PageHome from "./pages/page-home"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PageHome />} />
        <Route path="/componentes" element={<PageComponents />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
