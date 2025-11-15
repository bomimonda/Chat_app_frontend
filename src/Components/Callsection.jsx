import React from 'react'
import Chatsheader from './Chatsheader'
import { FiEdit } from "react-icons/fi";
import { BiMenuAltLeft } from "react-icons/bi";
import { MdAddIcCall } from "react-icons/md";
import { HiOutlinePhoneMissedCall } from "react-icons/hi";
import { SlCallIn } from "react-icons/sl";
import { NavLink } from 'react-router-dom';
const Callsection = () => {
      let data = [ 1, 2, 3, 4, 5, 6, 7, 8,1, 2, 3, 4, 5, 6, 7, 8 ];
  return (
    <div>
         <Chatsheader titel="Calls" icon1={""} icon2={ < HiOutlinePhoneMissedCall className="text-[27px] font-normal  cursor-pointer  h-[40px] " />}/>
           <div className="call h-[83vh] px-[5px] overflow-y-scroll pt-[15px] w-[100%]  ">
 {
      data.map((val,ind)=>{
        return(
          <NavLink to={`/Main/call/${ind}`}>
             <div  key={ind} className="chat1 flex flex-col cursor-pointer hover:bg-gray-200  rounded-[5px] justify-between  h-[85px] w-[100%]">
        <div className="one1 flex w-[100%] pt-[5px]  flex-wrap items-center  px-[10px] h-[150px]  justify-between ">
          <div className="first flex items-center gap-x-[15px] ">
            <div className="cir h-[59px] w-[59px] relative top-[5px] bg-amber-300 rounded-[50%]"></div>
            <div className="name  ml-[0.5rem] font-semibold">Sana T</div>
          </div>
          <div className="second font-semibold text-[13.5px]">10:00 AM</div>
          <div className="message relative top-[-10px] flex  gap-x-[10px] items-center pl-[80px]">
            <SlCallIn className="text-[18px] text-red-800" />
            <p className="text-[13px] font-semibold"> Missed call</p>
          </div>
        </div>
        
      </div>
          </NavLink>
        )
      })
     }
           </div>
      
    </div>
  )
}

export default Callsection
