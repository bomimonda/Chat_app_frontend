import axios from 'axios'
import {useNavigate} from "react-router-dom"
import React, { useRef } from 'react'
import { useState ,useEffect} from 'react'

import { useSelector } from 'react-redux'






const Form = () => {


    
    let navigate=useNavigate()
    let [titel1,settitel]=useState(0)
    let form11=useRef(null)
    let Chat=localStorage.getItem("Chatid")



 
  let userlist = useSelector((state) => {
    return state.Chat.user;
  });
  let chat=localStorage.getItem("Chatid")
   
  
     let Me=userlist.filter((val,ind)=>{
      return val._id==chat
    })
  
    console.log(Me);




let data=[
  {
    titel:"Log In",
    field:[
       { name: "email", type: "email", placeholder: "Email"   },
    { name: "password", type: "password", placeholder: "Password" },
    ]
     
  },{
    titel:"Sing Up",
    field:[
{ name: "name", type: "text", placeholder: "Full Name"  },
    { name: "email", type: "email", placeholder: "Email" },
    { name: "password", type: "password", placeholder: "Password"},
    ]
  }
]



async function Data(a){
    console.log("cccc");
    
    console.log(a);
    
  try {
      let res=await axios.post(`http://localhost:3000/Singin`,a)
    
   
    if (res.status==200) {

         localStorage.setItem("Chatid",res.data.id)
         console.log(res.data);
         
          form11.current.reset()
          navigate("/Main")
    }else if(res.status==400){

    console.log("nonu");
    

    }
  } catch (error) {
    console.log(error.response.data
);
    
  }
    
    
    
}

function change() {
    console.log(titel1);
    if (titel1===0) {
        settitel(1)
        form11.current.reset()
    }
    else{
        settitel(0)
         form11.current.reset()
    }
    
    
}



function Submit(e) {
     e.preventDefault()
  let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());
    obj.titel=data[titel1].titel
    console.log(obj);
    Data(obj)
    
}


console.log(Chat);

useEffect(() => {
    if (Me.length!==0) {
        navigate("/Main")
    }
        
  

  return () => {
    
  }
}, [])

if (Me.length!==0) {
   return 
}


else{
  return (
    <div>
       <div className="flex flex-col justify-center items-center bg-white h-[100vh]">
        <div
            className="mx-auto flex w-full flex-col justify-center px-5 pt-0 md:h-[unset] md:max-w-[50%] lg:h-[100vh] min-h-[100vh] lg:max-w-[50%] lg:px-6">
            
            <div
                className="my-auto mb-auto mt-8 flex flex-col md:mt-[70px] w-[350px] max-w-[450px] mx-auto md:max-w-[450px] lg:mt-[130px] lg:max-w-[450px]">
                <p className="text-[32px] font-bold text-zinc-950 dark:text-white">{data[titel1].titel}</p>
                <p className="mb-2.5 mt-2.5 font-normal text-zinc-950 dark:text-zinc-400">Enter your email and password
                    to {data[titel1].titel}!</p>
                
                <div className="relative my-4">
                    <div className="relative flex items-center py-1">
                        <div className="grow border-t border-zinc-200 dark:border-zinc-700"></div>
                        <div className="grow border-t border-zinc-200 dark:border-zinc-700"></div>
                    </div>
                </div>
                <div>
                    <form   onSubmit={(e)=>{
                        Submit(e)
                    }}  ref={form11}  className="mb-4">
                        <div className="grid gap-2">
                            <div className="grid gap-1">

                                {
                                    data[titel1].field.map((val,ind)=>{

                                         return(
                                            <>
                                             <label className="text-zinc-950 dark:text-white"
                                    htmlFor={val.name}>{val.name}</label><input
                                    className="mr-2.5 mb-2 h-full min-h-[44px] w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 focus:outline-0 dark:border-zinc-800 dark:bg-transparent dark:text-white dark:placeholder:text-zinc-400"
                                    id={val.name} placeholder={val.placeholder} autoComplete='off' type={val.type} 
                                     name={val.name}/>
                                            </>
                                         )
                                    })
                                }
                                <button
                                className="whitespace-nowrap bg-black text-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 mt-2 flex h-[unset] w-full items-center justify-center rounded-lg px-4 py-4 text-sm font-medium"
                                type="submit">{data[titel1].titel}</button>
                                
                                {/* <label className="text-zinc-950 dark:text-white"
                                    for="email">Name</label><input
                                    className="mr-2.5 mb-2 h-full min-h-[44px] w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 focus:outline-0 dark:border-zinc-800 dark:bg-transparent dark:text-white dark:placeholder:text-zinc-400"
                                    id="email" placeholder="Username" type="email" autocapitalize="none"
                                    autocomplete="email" autocorrect="off" name="userName"/>
                                <label className="text-zinc-950 dark:text-white"
                                    for="email">Email</label><input
                                    className="mr-2.5 mb-2 h-full min-h-[44px] w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 focus:outline-0 dark:border-zinc-800 dark:bg-transparent dark:text-white dark:placeholder:text-zinc-400"
                                    id="email" placeholder="name@example.com" type="email" autocapitalize="none"
                                    autocomplete="email" autocorrect="off" name="email"/><label
                                    className="text-zinc-950 mt-2 dark:text-white" for="password">Password</label><input
                                    id="password" placeholder="Password" type="password"
                                    autocomplete="current-password"
                                    className="mr-2.5 mb-2 h-full min-h-[44px] w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 focus:outline-0 dark:border-zinc-800 dark:bg-transparent dark:text-white dark:placeholder:text-zinc-400"
                                    name="password"/></div><button
                                className="whitespace-nowrap bg-black text-white ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 mt-2 flex h-[unset] w-full items-center justify-center rounded-lg px-4 py-4 text-sm font-medium"
                                type="submit">Sign in</button> */}
                              </div>
                        </div>
                    </form>
                    <p>Forgot your password?</p>
                    
                    <p >
                        Don't
                            have an account?<span onClick={()=>{
                                change()
                                
                            }}>{data[titel1].titel}</span></p>
                </div>
            </div> 
        </div>

       
    </div>
    </div>
  )

}
}

export default Form
