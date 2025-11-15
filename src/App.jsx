import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Main from './Components/Main'
import { createBrowserRouter, RouterProvider } from "react-router";
import Chatsection from './Components/Chatsection'
import Callsection from './Components/Callsection'
import Chating from './Components/Chating'
import Callinfo from './Components/Callinfo'
import Setstart from './Components/Setstart'
import Chatshot from './Components/Chatshot'
import WatchmenClip from "./Short"
import Header from './Components/Header'
import Header1 from './Hed'
import Sidebar99 from './Bar'
import INside from './INside'
import Form from './Form'
import Protected from './Components/Protected'
function App() {
 let router=createBrowserRouter([
  {
    path:"/Main",
    element:<Protected/>,
    
    children:[
     
      {
        path:"/Main/Chat",
        element:<Setstart img={"Callsimage.png"}/>
      },
      {
        path:"/Main/Call",
        element:<Setstart img={"Callsimage.png"}/>
      },
      {
        path:"/Main/chat/:id",
        element:<Chatshot/>
      },
      {
        path:"/Main/call/:id",
        element:<Callinfo/>
      },
       {
        path:"/Main/Status",
        element:<Callsection/>
      },
       {
        path:"/Main/profile",
        element:<Setstart img={"Callsimage.png"}/>
      },
    ]
  },

   {
        path:"/",
        element:<Form/>
      },
 ])

  return (
    <>
    <RouterProvider router={router}/>

    {/* <Sidebar99/>
    
   <WatchmenClip/>  */}
      
    </>
  )
}

export default App
