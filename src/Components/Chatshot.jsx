import React from "react";
import Chatcomponent from "./Chatcomponent";
import ChatingHeader from "./ChatingHeader";
import { useParams } from "react-router";
import { useSelector } from "react-redux";

const Chatshot = () => {
  let { id } = useParams();
  console.log(id);

  let chating11 = useSelector((state) => {
    return state.Chat.chating;
  });

  console.log("chating11");
  console.log(chating11);

  // console.log(chating11.data.length);

  // console.log(chating11.data[0].messages);

  return (
    <>
      <ChatingHeader />
      <div className="h-[83.9%] w-[100%] ">
        <div className="chat  flex flex-col  overflow-y-scroll top-[0px]  justify-between relative h-[91%] ">
          <div className="chat w-[100%] flex flex-col   h-[1900px] bg-white">
            {chating11?.data?.[0]?.messages?.map((val, ind) => (
              <div key={ind} className="   w-[100%]">
            
                      <h1
                  className={`${
                    val.receiver == id
                      ? "bg-[#2F607D] text-white mb-2 mt-2 relative mr-[60px] float-end transform "
                      : "bg-[#0079A4] text-white relative ml-[60px] left-2"
                  } 
      font-sans rounded-md break-words max-w-[27rem] w-[max-content]  px-4 py-2 font-semibold mt-5`}
                >
                  {val.message}

                  <span className="text-[12px] ml-[30px]">{val.time}</span>
                </h1>

               
              </div>
            ))}
          </div>
        </div>
        <Chatcomponent />
      </div>
    </>
  );
};

export default Chatshot;
