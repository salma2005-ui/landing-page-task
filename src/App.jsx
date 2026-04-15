import React from 'react'
import Navbar from './components/Navbar'
import { BrowserRouter, Route,Routes } from 'react-router-dom'
import Home from './Pages/Home' 
import Cars from './Pages/Cars'
import MyBooking from './Pages/MyBooking'
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
<Routes>
    <Route path='/' element={<Home/>}/>
    <Route path='/Cars' element={<Cars/>}/>
    <Route path='/MyBooking' element={<MyBooking/>} />
    
    </Routes>
    </BrowserRouter>
   

    </div>
  )
}

export default App