import React from "react";
import { FaCheck } from "react-icons/fa6";
import { FaCheckDouble } from "react-icons/fa6";
import { MdCheck } from "react-icons/md";
import { NavLink } from "react-router";
import { LiaCheckDoubleSolid } from "react-icons/lia";
import { useSelector } from "react-redux";
import { userchat } from "../Slice";
import { useDispatch } from "react-redux";
import { useParams } from "react-router";
const Chatsuser = () => {
  let data = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8];
  let chatid = localStorage.getItem("Chatid");
  let userlist = useSelector((state) => {
    return state.Chat.user;
  });

  let { id } = useParams();

  let dispatch = useDispatch();
  let socketlist = useSelector((state) => {
    return state.Chat.Socketlist;
  });
  const keys = Object.keys(socketlist);

  console.log("sss");
  console.log(socketlist);
  console.log("Key");
  console.log(keys);

  // console.log(userlist);
  // let as=userlist.map((val,ind)=>{
  //   return keys.includes(val._id)
  // })
  // console.log(as);

  return (
    <div className="h-[91%] overflow-y-scroll px-[5px]  pt-[15px] w-[100%] ">
      {userlist.map((val, ind) => {
        let a = keys.includes(val._id);
        console.log(a);
        console.log(chatid);
        console.log("Hello 8888888888");
        console.log(val);

      

        // let b=keys.includes(chatid)
        // console.log("user11");

        // console.log(b);

        return (
          <NavLink to={`/Main/chat/${val._id}`}>
            <div
              key={ind}
              onClick={() => {
                dispatch(userchat([val._id, chatid]));
              }}
              className={`chat1 ${val._id == chatid ? "hidden" : "flex"}  ${
                val._id == id ? "bg-gray-200" : ""
              }  mb-[5px] flex-col cursor-pointer hover:bg-gray-200  rounded-[5px] justify-between  h-[85px] w-[100%]`}
            >
              <div className="one1 flex w-[100%] pt-[5px]  flex-wrap items-center  px-[10px] h-[150px]  justify-between ">
                <div className="first flex items-center gap-x-[15px] ">
                  <div
                    className={`cir h-[59px] w-[59px] relative top-[5px] ${
                      a == true ? "bg-blue-800" : "bg-blue-800"
                    } flex justify-center items-center text-[25px] text-blue-300 font-semibold rounded-[50%]`}
                  >
                     <div className={`cir absolute ${val.Image==""?"hidden":""} bg-amber-300 h-[59px] w-[59px]  rounded-[50%]`}>
                            <img src={val.Image} className="h-[100%] w-[100%] rounded-[50%]" alt="" srcset="" />
                     </div>
                    {val.name[0]}
                    <div
                      className={`online h-[10px] absolute right-[-5px] top-[2px] w-[10px] rounded-full ${
                        a == true ? "bg-green-600" : "bg-black"
                      } `}
                    ></div>
                  </div>
                  <div className="name  ml-[0.5rem] font-semibold">
                    {val.name}
                  </div>
                </div>
                <div className="second font-semibold text-[13.5px]">
                  10:00 AM
                </div>
                <div className="message relative top-[-10px] flex  gap-x-[10px] items-center pl-[80px]">
                  <MdCheck className="text-[20px]" />
                  <p className="text-[13px] font-semibold"> KAHA HO YAR</p>
                </div>
              </div>
            </div>
          </NavLink>
        );
      })}
    </div>
  );
};

export default Chatsuser;
