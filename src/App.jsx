import { Route, Routes } from "react-router-dom"
import FloatingActions from "./components/FloatingActions/FloatingActions"
import Footer from "./components/Footer/Footer"
import Navbar from "./components/Navbar/Navbar"
import Home from "./Pages/Home/Home"


function App() {
  

  return (
    <>
    <Navbar/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
      </Routes>
    </main>

    <Footer/>
    <FloatingActions/>

      
    </>
  )
}

export default App
