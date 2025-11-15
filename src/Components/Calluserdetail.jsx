import React from "react";
import { IoCall } from "react-icons/io5";
import { IoVideocamOutline } from "react-icons/io5";
import { BsChatText } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import { FcEndCall } from "react-icons/fc";
const Calluserdetail = () => {
    let a=[1,2,3,4,5]
  return (
    <div className="parent">
      <div className="h-[70px] w-[95%]  m-auto items-center justify-between pr-[30px]  flex border-[1px] border-gray-200">
        <div className="one flex gap-x-[10px] h-[100%] pl-[20px] items-center">
          <div className="profile h-[55px] w-[55px] rounded-full bg-green-600"></div>
          <h1 className="text-[19px] font-semibold">Sana T</h1>
        </div>

        <div className="two gap-x-[20px] flex">
          <IoCall className="text-[23px]" />
          <IoVideocamOutline className="text-[23px]" />
          <BsChatText className="text-[23px]" />
        </div>
      </div>
      {/* call detail */}
      <div className="h-[max-content] w-[95%]  m-auto  flex-col justify-center pr-[30px]  flex border-[1px] border-gray-200">
        <p className="text-[16px] pb-[25px] pt-[18px] pl-[35px]">Wenesday</p>
       {a.map((val,ind)=>{
        return(
            
                 <div className="calls flex pl-[35px] pb-[15px]  justify-between">
          <div className="calldetail gap-x-[15px] flex items-center">
            <FcEndCall className="text-[20px]" />
            <p className="text-[14px]">Missed vioce call at 10:00AM</p>
          </div>
          <div className="statu s">
            <p className="text-[14px]">Unanswered</p>
          </div>
        </div>
           
        )
       })}
       
      </div>
    </div>
  );
};

export default Calluserdetail;
