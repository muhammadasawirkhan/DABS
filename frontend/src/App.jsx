import React from 'react'
import './index.css'
import {Routes,Route} from 'react-router-dom'
import Home from '../../frontend/src/Pages/Home.jsx'
import Doctors from '../../frontend/src/Pages/Doctors.jsx'
import Login from '../../frontend/src/Pages/Login.jsx'
import About from '../../frontend/src/Pages/About.jsx'
import Contact from '../../frontend/src/Pages/Contact.jsx'
import MyProfile from '../../frontend/src/Pages/MyProfile.jsx'
import MyAppointments from '../../frontend/src/Pages/MyAppointments.jsx'
import Appointment from '../../frontend/src/Pages/Appointment.jsx'
import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'






const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/doctors' element={<Doctors/>}/>
        <Route path='/doctors/:speciality' element={<Doctors/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/my-profile' element={<MyProfile/>}/>
        <Route path='/my-appointments' element={<MyAppointments/>}/>
        <Route path='/appointment/:docId' element={<Appointment/>}/>


        







      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App;
