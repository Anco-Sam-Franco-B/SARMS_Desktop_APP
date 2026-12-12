import React from 'react'
import { Outlet } from 'react-router-dom'
import TitleBar from '../components/TitleBar'

function MainLayout() {
  return (
    <>
      <TitleBar />
      <Outlet/>
    </>
  )
}

export default MainLayout
 