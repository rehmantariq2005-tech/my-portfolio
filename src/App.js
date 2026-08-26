import axios from 'axios'
import React, { useEffect,useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Main from './Main'
import Edit from './Edit'
import Apidata from './Apidata'

const App = () => {
 
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Apidata />}></Route>
        <Route path='/edit/:id' element={<Edit />}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
  }
export default App