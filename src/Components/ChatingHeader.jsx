import React from 'react'
import { GoDeviceCameraVideo } from "react-icons/go";
import { IoCallOutline } from "react-icons/io5";
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const ChatingHeader = () => {

    let{id}=useParams()
  console.log(id);
    let userid=useSelector((state)=>{
    return state.Chat.user
    })
  
    let chatuser=userid.filter((val,ind)=>{
      return val._id==id
    })
  

    console.log("userrrre");
    
    console.log(chatuser);




  return (
    <div className='h-[70px]  bg-gray-100 flex justify-between pl-[10px] items-center pr-[30px] w-[100%]'>
        <div className="user flex h-[100%] pl-[10px] gap-x-[10px] items-center">
            <div className="image h-[55px]  w-[55px] rounded-full flex justify-center font-semibold text-[25px] items-center bg-blue-800 text-blue-400">
              {chatuser[0]==undefined?"":chatuser[0].name[0]}
            </div>
            <h1 className='text-[20px] font-semibold'>{chatuser[0]==undefined?"":chatuser[0].name}</h1>
        </div>

        <div className="calls flex items-center ">
            <div className="box h-[45px] flex justify-center hover:bg-gray-300 cursor-pointer border-[1px] border-gray-200 items-center rounded-l-[5px] text-[20px] w-[45px] ">
                <GoDeviceCameraVideo />
            </div>
             <div className="box h-[45px] flex justify-center hover:bg-gray-300 cursor-pointer  border-[1px] border-gray-200 items-center rounded-r-[5px] text-[20px] w-[45px] ">
                <IoCallOutline />
             </div>
        </div>
      
    </div>
  )
}

export default ChatingHeader
