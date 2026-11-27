import React from 'react'
import Hero from '../../HomeComponets/Hero/Hero'
import AboutSection from '../../HomeComponets/AboutSection/AboutSection'
import Specialties from '../../HomeComponets/Specialties/Specialties'
import WhyChooseUs from '../../HomeComponets/WhyChooseUs/WhyChooseUs'
import Testimonials from '../../HomeComponets/Testimonials/Testimonials'
import FAQ from '../../HomeComponets/FAQ/FAQ'
import AppointmentCTA from '../../HomeComponets/AppointmentCTA/AppointmentCTA'
import Statistics from '../../HomeComponets/Statistics/Statistics'
import Approach from '../../HomeComponets/Approach/Approach'
import Videos from '../../HomeComponets/Videos/Videos'

const Home = () => {
  return (
    <>
    <Hero/>
    <AboutSection/>
    <Specialties/>
    <WhyChooseUs/>
    <Approach/>
    <Videos/>
    <Testimonials/>
    <FAQ/>
    <Statistics/>
    <AppointmentCTA/>

    

    </>

  )
}

export default Home