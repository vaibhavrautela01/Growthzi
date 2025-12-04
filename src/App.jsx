import React from 'react'
import HomePage from './pages/HomePage/Homepage'
import { Routes, Route, BrowserRouter, Navigate } from "react-router-dom";


function App() {
  return (
         <BrowserRouter>
              <Routes>
                <Route path="/" element={<HomePage/>} />
              </Routes>
         </BrowserRouter>
    
  )
}

export default App
