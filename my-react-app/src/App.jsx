import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Apout from './components/Apout/Apout'
import Portfolio from './components/Portfolio/Portfolio'
import Contact from './components/Contact/Contact.jsx'

function App() {
 let routes=createBrowserRouter([
{path:"",element:<Layout/>,children:[
  {index:true, element:<Home/>},
  {path:"apout" , element:<Apout/>},
  {path:"portfolio" , element:<Portfolio/>},
  {path:"contact" , element:<Contact/>}
]}
 ])

  return (
    <>
      <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
