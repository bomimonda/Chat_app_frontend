import React from "react";
import { FiEdit } from "react-icons/fi";
import { BiMenuAltLeft } from "react-icons/bi";
const Chatsheader = ({titel,icon1,icon2}) => {
  return (
    <div>
      <div className="one h-[60px]   flex mt-[10px] justify-between px-[25px] items-center">
        <p className="text-[20px] font-semibold">{titel}</p>
        <div className="icon flex items-center gap-x-[22px]">
          <div className={`one h-[38px] ${icon1==""?"hidden":''} w-[38px] flex  rounded-[5px] justify-center items-center hover:bg-gray-300 `}>
            {icon1}
          </div>
          <div className="second h-[35px] w-[35px] flex  rounded-[5px] justify-center items-center hover:bg-gray-300 ">
            {icon2}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatsheader;
