import React from 'react'
import {io} from "socket.io-client"
import { useParams } from 'react-router-dom'
import { useEffect ,useMemo} from 'react'
import { useDispatch } from 'react-redux'
import { User11 } from '../Slice'
import { chat } from '../Slice'


const Chatcomponent = () => {

    let dispatch=useDispatch()
let{id}=useParams()
  console.log(id);
let chatid=localStorage.getItem("Chatid")


 let socket=useMemo(()=>{
  return io(`http://localhost:3000`)
},[])




useEffect(() => {
  console.log("pppppppppppp");
  if (chatid!=="") {
      dispatch(User11())
  }

  socket.on("rec",(data)=>{
    console.log("hhhshshhsp");
    
    console.log(data);
    
  })

 
}, [])



function submite11(e) {
    e.preventDefault()


const now = new Date();
const time = now.toLocaleTimeString("en-US", {
  hour: "numeric",
  minute: "numeric",
  hour12: true
});


  let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());

    obj.receiver=id
    obj.sender=chatid
    obj.time=time
    console.log("tilo");
    
    console.log(obj);
   if (obj.message!=="") {
     dispatch(chat(obj))
      socket.emit("message",obj)
      e.target.reset()
   }
    
//     socket.on("rec",(data)=>{
//     console.log("muja mil gia  ppppppfffffff");
    
// console.log(data);



// })
    
}

  return (
    <div className='stickey  mt-[40px] mb-[20px] h-[50px] top-[-0%] w-[100%]'>
       <div className='h-[30px]  bg-white  w-[100%]    '>
       <footer className=" rounded-[5px]  border-[2px] border-gray-300">
        <form  onSubmit={(e)=>{
            submite11(e)
        }} >
                     
                  
                <div className={`flex items-center bg-white gap-2 "bg-gray-800" py-[4px] rounded-xl `}>
                    <button className="p-2  rounded-lg text-[#0079A4]  ">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path  strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/>
                        </svg>
                    </button>

                    <input type="text" name='message' autoComplete='off'    placeholder="Your message" className="flex-1 bg-white text-black  focus:outline-none  placeholder-gray-400"/>
                   
 <button className={`p-2   rounded-lg text-[#0079A4]  `}>
    
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                        </svg>
                    </button>

                    <button className="p-2  rounded-lg  text-[#0079A4] ">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path  strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
                            <path  strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                    </button>
                    <button className="p-2  rounded-lg text-[#0079A4]  ">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path  strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"/>
                        </svg>
                    </button>
                    <button className="p-2  rounded-lg text-[#0079A4]  ">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                        </svg>
                    </button>
                </div>
                 </form>
            </footer>
     
      
    </div>
    </div>
  )
}

export default Chatcomponent
