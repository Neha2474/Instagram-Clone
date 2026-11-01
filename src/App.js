import React from 'react'
import Login from "./pages/login.jsx"
import Password from "./pages/password.jsx"
import Create from "./pages/create.jsx"
import Mobile from './pages/mobile.jsx'
import Email from './pages/email.jsx'
import {BrowserRouter, Navigate, Routes, Route} from "react-router-dom"
//import 'bootstrap/dist/css/bootstrap.min.css';\

const App = () => {
  return (
   <BrowserRouter>
	    <Routes>
            <Route path="/" element={<Navigate to="/Login" replace />} />
		    <Route path="/Login" element={<Login />}></Route>
            <Route path="/password" element={<Password />}></Route>
		    <Route path="/create" element={<Create />}></Route>
            <Route path="/Mobile" element={<Mobile />}></Route>
            <Route path="/Email" element={<Email />}></Route>
            <Route path="*" element={<Navigate to="/Login" replace />} />
	    </Routes>
   </BrowserRouter>
  )
}

export default App
