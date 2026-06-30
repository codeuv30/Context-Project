import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../../components/Navbar'

const MainLayout = () => {
  return (
    <div className='h-screen w-screen bg-gray-800 text-white font-thin py-[2.5%] px-[10%] overflow-x-hidden'>
        <Navbar />
        <Outlet />
    </div>
  )
}

export default MainLayout