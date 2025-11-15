import React, { useState,useEffect } from "react";
import { MdOutlineEdit } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Setimage } from "../Slice";
import { useSelector } from "react-redux";
import { socket } from "./socket_connection";
import { socketimage } from "../Slice";
export default function WhatsAppProfile() {
    let navigate=useNavigate()
    let dispatch=useDispatch()
    let[check,setcheck]=useState(true)
    let chat=localStorage.getItem("Chatid")
    let[input,setinput]=useState("Hey there! I am using WhatsApp.pp")
    let[img,setimg]=useState("")

  let userlist=useSelector((state)=>{
return state.Chat.user
  })
  console.log(userlist);
  let Me=userlist.filter((val,ind)=>{
    return val._id==chat
  })

  console.log(Me);

   useEffect(() => {
     
    socket.on("imageupload",(data)=>{
         dispatch(socketimage(data))
    })
     return () => {
      
     }
   }, [])
   
  
  

    function sub(e) {
       e.preventDefault()
  let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());
    console.log("imggg");
    
    console.log(obj);
    formData.append("userid",chat)
    // formData.append("Image",obj.image)
    
    dispatch(Setimage(formData))
      
    }
  return (
    <form  onSubmit={(e)=>{
        sub(e)
      }}   className="w-[100%] flex flex-col justify-end  items-start h-[100%]  border  shadow-md p-4 bg-white">
      {/* Profile Image */}
      <div className="flex justify-center">
        <div className="w-[100px]  h-[100px] relative  rounded-full bg-gray-200  flex items-center justify-center">
            <div  className="cov w-[100%]  flex flex-col  absolute  h-[100%]  justify-center items-center rounded-full  one22 ">
                <img src={img!==""?img:Me.length!==0?Me[0].Image:""} className="w-[100%] rounded-full object-cover object-center flex flex-col  absolute  h-[100%]" alt="" />
                <label htmlFor="hp"  className="rounded-full h-[100%] w-[100%] hover:bg-black hover:opacity-30   absolute   bg-transparent  "> <MdOutlineEdit className="text-[20px]  text-white" /></label>
                <input onChange={(e)=>{
                    setimg(URL.createObjectURL(e.target.files[0]))
                    console.log(img);
                    
                }}  id="hp" className="hidden " name="file" type="file"/>
                {/* <MdOutlineEdit className="text-[25px]  text-white" /> */}
            </div>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-[50px] h-[50px] text-gray-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        </div>
      </div>

      {/* About Section */}
      <div className="mt-6  w-[100%] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-700 font-medium">About</span>
          <span className="text-gray-500 hover:text-gray-700"><MdOutlineEdit onClick={()=>{
            setcheck(!check)
          }} className="text-[25px]" /></span>
        </div>

        <textarea maxLength={65} type="text" onInput={(e)=>{
            setinput(e.target.value)
       }}   readOnly={check} className={`w-[100%] ${check==false?"border-b-[1px] ":""} border-gray-400 focus:outline-none`} value={input}/>
        
          <div className="flex items-center justify-between">
          <span className="text-gray-700 font-medium">Name</span>
          <span className="text-gray-500 hover:text-gray-700"><MdOutlineEdit onClick={()=>{
            setcheck(!check)
          }} className="text-[25px]" /></span>
        </div>

        <textarea maxLength={65} type="text" onInput={(e)=>{
            // setinput(e.target.value)
        }}   readOnly={check} name="userName" className={`w-[100%] ${check==false?"border-b-[1px] ":""} border-gray-400 focus:outline-none`} defaultValue={Me.length>0!==undefined?Me[0]?.name:""}/>
        
        
        {/* <p className="text-gray-600 text-sm">
          Hey there! I am using WhatsApp.pp
        </p> */}

        {/* Phone number */}
        <div>
          <p className="text-gray-700 font-medium">Phone number</p>
          <p className="text-gray-600 mt-1">{chat}</p>
        </div>
      </div>

      {/* Logout Button */}
      <div className="mt-6">
        <div className="one flex flex-row-reverse gap-x-[30px]">
            <button  onClick={()=>{
                
                localStorage.setItem("Chatid","")
                navigate("/")
            }} className="w-full bg-[#0ea5db] text-white py-2 rounded-md hover:bg-[#0b84b1]  transition">
          Log out
        </button>
          <button   type="submit" className="w-full bg-[#10b0eb] text-white py-2 rounded-md hover:bg-[#0b84b1] transition">
          Submit
        </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Chat history on this computer will be cleared when you log out.
        </p>
      </div>
    </form>
  );
}
