import React from 'react'
import { Outlet } from 'react-router-dom'
import NavBar from '../components/UI/NavBar' 

function AdminLayout() {
  return (
    <div className="w-full h-screen flex overflow-hidden bg-white relative">
      <NavBar/>
      <main className="w-[80%] min-w-0 flex-1  text-black  mt-10 h-[95vh] overflow-y-auto relative flex flex-col  gap-3">
        <Outlet/>
      </main>
    </div>
  )
}

export default AdminLayout
