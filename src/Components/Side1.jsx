import React, { useEffect } from "react";
import WhatsAppProfile from "./Profileedit";

import Chatsection from "./Chatsection";
import Callsection from "./Callsection";
import { useLocation } from 'react-router-dom';
import Chatsuser from "./Chatsuser";
import { useParams } from "react-router-dom";
const Side1 = () => {
  let location = useLocation();
   let{id}=useParams()
    // console.log(id);

  useEffect(() => {
    console.log(location.pathname);
    
  
    return () => {
      
    }
  }, [location])


  if (location.pathname=="/Main/Chat") {
     return(
      <div className="h-[100%]  w-[560px] bg-white border-r-[1px] border-gray-300">

     <Chatsection/>
    
    </div>
     )
  }else if(location.pathname==`/user/${id}`){
  return(
     <div className="h-[100%]  w-[560px] bg-white border-r-[1px] border-gray-300">

     <Chatsection/>
    
    </div>
  ) 
  }
  else if(location.pathname=="/Main/Call"){
    return(
      <div className="h-[100%]  w-[560px] bg-white border-r-[1px] border-gray-300">
     <Callsection/>
     {/* <Chatsection/> */}
    
    </div>
     )
  }
  else if(location.pathname==`/Main/call/${id}`){
  return(
     <div className="h-[100%]  w-[560px] bg-white border-r-[1px] border-gray-300">

      <Callsection/>
    
    </div>
  ) 
  }
  else if(location.pathname=="/Main/profile"){
    return(
     <div className="h-[100%]  w-[560px] bg-red-500 border-r-[1px] border-gray-300">
  <WhatsAppProfile/>
     {/* <Chatsection/> */}
    
    </div>
  ) 
  }else{
     return(
     <div className="h-[100%]  w-[560px] bg-white border-r-[1px] border-gray-300">

     <Chatsection/>
    
    </div>
     )
  }
};

export default Side1;
