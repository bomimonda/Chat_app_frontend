import React from 'react'
import Chatsheader from "./Chatsheader";
import Chatsuser from "./Chatsuser";
import { FiEdit } from "react-icons/fi";
import { BiMenuAltLeft } from "react-icons/bi";
const Chatsection = () => {
  return (
    <div className='h-[97%]'>
      <Chatsheader titel="Chats" icon1={<FiEdit className="text-[24px] cursor-pointer" />} icon2={ <BiMenuAltLeft className="text-[27px] font-normal  cursor-pointer  h-[40px] " />}/>
     <Chatsuser/>
    </div>
  )
}

export default Chatsection
