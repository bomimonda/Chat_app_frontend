import React from 'react'
import { Outlet } from "react-router";

const Content = () => {
  return (
    <div className='h-[100%]  w-[100%] bg-white'>
      <Outlet/>
    </div>
  )
}

export default Content
