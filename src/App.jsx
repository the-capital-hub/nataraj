import { Route, Routes } from "react-router-dom"
import FloatingActions from "./components/FloatingActions/FloatingActions"
import Footer from "./components/Footer/Footer"
import Navbar from "./components/Navbar/Navbar"
import Home from "./Pages/Home/Home"
import About from "./Pages/About/About"
import Services from "./Pages/Services/Services"
import ServiceDetail from "./Pages/ServiceDetails/ServiceDetail"
import ClinicFacilities from "./Pages/ClinicFacilities/ClinicFacilities"
import Procedures from "./Pages/Procedures/Procedures"
import Contact from "./Pages/Contact/Contact"
import Appointment from "./Pages/Appointment/Appointment"
import PrivacyPolicy from "./Pages/PrivacyPolicy/PrivacyPolicy"
import TermsConditions from "./Pages/TermsConditions/TermsConditions"
import MedicalDisclaimer from "./Pages/MedicalDisclaimer/MedicalDisclaimer"
import PatientResources from "./Pages/PatientResources/PatientResources"
import Blogs from "./Pages/Blogs/Blogs"
import FAQs from "./Pages/FAQs/FAQs"
import Videos from "./Pages/Videos/Videos"
import Gallery from "./Pages/Gallery/Gallery"
import ScrollToTop from "./components/ScrollToTop/ScrollToTop"


function App() {
  

  return (
    <>
    <Navbar/>
    <ScrollToTop/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route
  path="/about-clinic"
  element={<ClinicFacilities />}
/>
<Route
  path="/procedures"
  element={<Procedures />}
/>
<Route
  path="/patient-resources"
  element={<PatientResources />}
/>
<Route path="/blogs" element={<Blogs />} />
<Route path="/faqs" element={<FAQs />} />
<Route path="/videos" element={<Videos />} />
<Route path="/gallery" element={<Gallery />} />
<Route
  path="/contact"
  element={<Contact />}
/>
<Route
  path="/appointment"
  element={<Appointment />}
/>
<Route path="/privacy-policy" element={<PrivacyPolicy />} />
<Route path="/terms-conditions" element={<TermsConditions />} />
<Route
  path="/disclaimer"
  element={<MedicalDisclaimer />}
/>
      </Routes>
    </main>

    <Footer/>
    <FloatingActions/>

      
    </>
  )
}

export default App
