import { useState } from 'react'
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";

import Login from './App/Login'
import List from './App/List'
import Signup from './App/Signup'
import Home from './App/Home';
import Browse from './App/Browse';
import LoginPage from './Components/LoginPage';



function App() {


  return (
    <>
      <div>
      

     <BrowserRouter>
     
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Browse" element={<Browse />} />
      <Route path="/Login" element={<LoginPage />} />
      <Route path='/list' element={< List />}/>
      <Route path="/Signup" element={<Signup />} />

     </Routes>
     
     
     </BrowserRouter>
     

      </div>
     
    </>
  )
}

export default App
