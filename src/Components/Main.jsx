import React, { useCallback, useMemo, useState ,useEffect} from 'react'
import Header from './Header'
 import Side1 from './Side1'
 import Navbar from './Navbar'
 import Content from './Content'
 import {io} from 'socket.io-client'
 import { useDispatch } from 'react-redux'
 import { useSelector } from 'react-redux'
 import { socketid ,offline} from '../Slice'
 import { Chat11 } from '../Slice'
 
const Main = () => {
  let[hidden,sethidden]=useState(false)

    let dispatch=useDispatch()
   
   
    
        let socket=useMemo(()=>{
      return io(`http://localhost:3000`)
    },[])
       let auth=localStorage.getItem("Chatid")
   let chatid=localStorage.getItem("Chatid")
   let upp=useSelector((state)=>{
         return state.Chat.user
        
   })
   console.log(upp);
   
    
 useEffect(() => {

    

   console.log("kada llalalalla");
   
   
     socket.on("connect",()=>{
       console.log("hppoi");
       
   console.log(socket.id);
   
   
   })
   
   
   socket.emit("user-join",chatid)
   socket.on("list",(data)=>{
   console.log("list");
   console.log(data);
   dispatch(socketid(data))
   
   
   
     })
   
   
   socket.on("rec",(data)=>{
       console.log("muja mil gia");
       let send={}
      send.chatter=[data.sender,data.receiver]
      send.messager=data
console.log(send);

   console.log(data);
   dispatch(Chat11(send))
   
   })
   
socket.on("user",(data22)=>{
   console.log(data22);
   
   
   })

   
   
   socket.on("user-offline",(data)=>{
   console.log("offff");
   console.log(data);
   dispatch(offline(data))
   
   })
  
 
   return () => {
   socket.disconnect()
   }
 }, [])



 
  
 
    

 
function show() {
  sethidden(!hidden)
}
  
  
  
  return (
    <div className='h-[auto] overflow-y-hidden w-[100%] bg-amber-300'>
      
        <Header/>
        <div className="content h-[93.2vh] flex bg-red-500 w-[100%]">
          <div className="one relative z-[5] h-[93.2vh] w-[60px]">
              <Navbar show={show} />
          </div>
            <Side1/>
            <Content/>
            
              

        </div>
      
    </div>
  )
}

export default Main
