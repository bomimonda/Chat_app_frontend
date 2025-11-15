import React, { useEffect, useMemo } from 'react'
import Main from './Main'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import {io} from 'socket.io-client'
import { Chat11 } from '../Slice'
import { socketid ,offline} from '../Slice'



import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { User11 } from '../Slice'

const Protected = () => {
 let navigate=useNavigate()
 let dispatch=useDispatch()
let chat=localStorage.getItem("Chatid")
 
  let userlist = useSelector((state) => {
    return state.Chat.user;
  });
 

   let Me=userlist.filter((val,ind)=>{
    return val._id==chat
  })

  console.log(Me);

  console.log(userlist);


  
  
//      let socket=useMemo(()=>{
//    return io(`http://localhost:3000`)
//  },[])
    let auth=localStorage.getItem("Chatid")
let chatid=localStorage.getItem("Chatid")
let upp=useSelector((state)=>{
      return state.Chat
     
})

console.log(upp);




// let socket=io(`http://localhost:3000`)

// let userget=async()=>{
// try {
//        let res=await axios.get(`http://localhost:3000/user11`)
//        console.log(res);
       
// } catch (error) {
//   console.log(error);
  
// }
// }





  
   
    
    
     useEffect(() => {
  if (chatid!=="") {
      dispatch(User11())
  }else if(userlist.length==0){
localStorage.setItem("Chatid","")
  }



//   socket.on("connect",()=>{
//     console.log("hppoi");
    
// console.log(socket.id);


// })


// socket.emit("user-join",chatid)
// socket.on("list",(data)=>{
// console.log("list");
// console.log(data);
// dispatch(socketid(data))
// socket.on("user",(data22)=>{
// console.log(data22);

// socket.on("rec",(data)=>{
//     console.log("muja mil gia");
    
// console.log(data);
// dispatch(Chat11(data))

// })

// })


//   })




// socket.on("list",(data)=>{
// console.log("list");
// console.log(data);





// socket.on("user-offline",(data)=>{
// console.log("offff");
// console.log(data);
// dispatch(offline(data))






    if (auth!=="") {
    
         navigate("/Main")
         }else{
       navigate("/")
         }

         return()=>{

         }
     
     }, [auth])
    
   
   
      if (auth!=="") {
              return <Main/>
         }

            
}

export default Protected
