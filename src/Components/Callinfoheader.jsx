import React from 'react'
import { RxCross2 } from "react-icons/rx";
const Callinfoheader = () => {
  return (
    <div>
        <div className="one h-[50px] flex justify-between px-[35px] items-center w-[100%] ">
            <h1 className='text-[20px] font-semibold'>
                Call info
            </h1>
            <div className="cross text-[20px] font-semibold">
                <RxCross2 className='text-[25px]' />
            </div>

        </div>
      
    </div>
  )
}

export default Callinfoheader
