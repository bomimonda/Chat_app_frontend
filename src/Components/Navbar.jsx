import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { BsChatText } from "react-icons/bs";
import { IoCallOutline } from "react-icons/io5";
import { FiPhone } from "react-icons/fi";
import { FaRegCircleUser } from "react-icons/fa6";
import { FaRegLifeRing } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { NavLink } from "react-router";
import {createPortal} from "react-dom"

const Navbar = ({show}) => {

 let[side,setside]=useState(false)

 function reverse1() {
  if (side==true) {
    setside(false)
  }
  
 }
  return (
  
    
    <div className={`h-[100%]   flex flex-col justify-between gap-y-[5px]  ${side==false?"w-[60px] relative transition-width duration-300  linear ":"w-[300px]  transition-width duration-300  linear  "} bg-[#E8E8E8]`}>
      <div className="first flex flex-col overflow-y-hidden  overflow-x-hidden  gap-y-[10px]">
      
        <NavLink
        to={"/Main"}>
 <div  onClick={()=>{
          setside(!side)
        }} className={`one h-[40px] flex items-center   ${side==true?"bg-gray-300 border-l-[3px] border-black":"border-l-[3px]  border-transparent"}   hover:bg-gray-300 hover:border-l-[3px]   hover:border-black  mt-[40px] mb-[10px] pl-[10px]  gap-x-[30px]` }>
         
          <div className="group flex relative">
            <span className="  flex gap-x-[40px]  cursor-pointer px-2 py-1">
              {" "}
              <IoMenu className="text-[25px] " /> Menu
            </span>
            <span className="group-hover:opacity-100 transition-opacity bg-gray-800 px-1   translate-y-[-30px] left-[10%]  translate-x-[-50%]  text-sm text-gray-100 rounded-md absolute  cursor-pointer opacity-0 top-0  mx-auto">
              {" "}
              menu
            </span>
          </div>
</div>
        </NavLink>
        
          {/* <IoMenu className="text-[25px] " /> */}
        
        
        <NavLink
        onClick={reverse1}
          className={({ isActive }) =>
            isActive
              ? "text-black bg-gray-300 border-black border-l-[3px] "
              : "text-black border-l-[3px] border-transparent hover:border-black "
          }
          to={"/Main/Chat"}
        >
          <div className="one h-[40px] mt-[0px] flex items-center hover:border-l-[3px] pl-[10px] border-l-[3px]  border-transparent       hover:bg-gray-300    ">
            <div className="group flex relative">
              <span className=" flex gap-x-[40px]  cursor-pointer px-2 py-1">
                {" "}
                <BsChatText className="text-[25px]" /> Chats
              </span>
              <span className="group-hover:opacity-100 transition-opacity bg-gray-800 px-1   translate-y-[-30px] left-[10%]  translate-x-[-50%]   text-sm text-gray-100 rounded-md absolute  cursor-pointer opacity-0 top-0  mx-auto">
                {" "}
                Chat
              </span>
            </div>
          </div>
        </NavLink>
        <NavLink
          onClick={reverse1}
         className={({ isActive }) =>
            isActive
               ? "text-black bg-gray-300 border-black border-l-[3px] "
              : "text-black border-l-[3px] border-transparent hover:border-black "
          }
          to={"/Main/Call"}
        >
          <div className="one h-[40px] flex items-center     pl-[10px]   hover:bg-gray-300  ">
            <div className="group flex relative">
              <span className="  flex gap-x-[40px]  cursor-pointer px-2 py-1">
                {" "}
                <FiPhone className="text-[25px]" /> Calls
              </span>
              <span className="group-hover:opacity-100 transition-opacity bg-gray-800 px-1  left-[10%]  translate-x-[-50%] translate-y-[-30px]     text-sm text-gray-100 rounded-md absolute  cursor-pointer opacity-0 top-0  mx-auto">
                {" "}
                Call
              </span>
            </div>
          </div>
        </NavLink>
            <NavLink
              onClick={reverse1}
             className={({ isActive }) =>
            isActive
               ? "text-black bg-gray-300 border-black border-l-[3px] "
              : "text-black border-l-[3px] border-transparent hover:border-black "
          }
          to={"/Main/Status"}
            >
                      <div className=" one h-[40px] flex items-center  pl-[10px]    hover:bg-gray-300   ">
          <div className="group flex relative">
            <span className="  flex gap-x-[40px]  cursor-pointer px-2 py-1">
              {" "}
              <FaRegLifeRing className="text-[25px]" /> Status
            </span>
            <span className="group-hover:opacity-100 transition-opacity bg-gray-800 px-1   translate-y-[-30px]  left-[10%]  translate-x-[-50%]  text-sm text-gray-100 rounded-md absolute  cursor-pointer opacity-0 top-0  mx-auto">
              {" "}
              Status
            </span>
          </div>
          {/* <FaRegLifeRing className="text-[25px]" /> */}
        </div>
            </NavLink>
      </div>

      <div className="second flex flex-col gap-y-[10px]  overflow-x-hidden">
        <NavLink 
        to={"/Main/profile"}

                     className={({ isActive }) =>
            isActive
               ? "text-black bg-gray-300 border-black border-l-[3px] "
              : "text-black border-l-[3px] border-transparent hover:border-black "
          }
        onClick={()=>{
          reverse1(),
          show()
           
        }}


        >
<div   className="one  h-[40px] flex items-center border-transparent  border-l-[3px] hover:border-l-[3px] pl-[10px]   hover:border-black  hover:bg-gray-300      ">
          <div className="group flex relative">
            <span className=" flex gap-x-[40px] cursor-pointer px-2 py-1">
              {" "}
              <FaRegCircleUser className="text-[25px]" /> Profile
            </span>
            <span className="group-hover:opacity-100 transition-opacity bg-gray-800 px-1   translate-y-[-30px]  left-[10%]  translate-x-[-50%]  text-sm text-gray-100 rounded-md absolute  cursor-pointer opacity-0 top-0  mx-auto">
              {" "}
              Profile
            </span>
          </div>

          {/* <FaRegCircleUser className="text-[25px]" /> */}
        </div>

        </NavLink>
        <div onClick={reverse1} className="set  h-[40px] flex items-center  pl-[10px]  border-transparent border-l-[3px] hover:bg-gray-300 hover:border-l-[3px]   hover:border-black      ">
          <div className="group flex relative">
            <span className="  flex gap-x-[40px] cursor-pointer px-2 py-1">
              {" "}
              <IoMdSettings className="text-[25px]" /> Setting
            </span>
            <span className="group-hover:opacity-100 transition-opacity bg-gray-800 px-1   translate-y-[-30px]  left-[10%]   translate-x-[-50%]  text-sm text-gray-100 rounded-md absolute  cursor-pointer opacity-0 top-[0px]  mx-auto">
              {" "}
              Setting
            </span>
          </div>
        </div>
      </div>
    </div>
   
  );
};

export default Navbar;
