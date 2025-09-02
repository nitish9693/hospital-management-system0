import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
// import Dashboard from "./pages/Dashboard";
import Footer from "./components/Footer"

function App() {

  return (
    <>
      <Router>
        <Navbar />
        <Routes>
          {/* <Route path="/dashboard" element={<Dashboard />} /> */}
        </Routes>
        <Footer />
      </Router>
    </>
  )
}

export default App;