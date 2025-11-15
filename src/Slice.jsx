import {
  createSlice,
  configureStore,
  createAsyncThunk,
  current,
} from "@reduxjs/toolkit";
import axios from "axios";



 export let User11=createAsyncThunk("/User",async()=>{
try {
       let res=await axios.get(`http://localhost:3000/user11`)
       console.log(res);
       if (res.data.data.length==0) {
         localStorage.setItem("Chatid","")
       }
       return res.data
       
} catch (error) {
  console.log(error);
  
}
})



 export let Setimage=createAsyncThunk("/setimage",async(a)=>{
try {
       let res=await axios.post(`http://localhost:3000/image`,a)
       console.log("Image 8888");
       
       console.log(res.data);
       return res.data
       
} catch (error) {
  console.log(error);
  
}
})





export let Chat11=createAsyncThunk("/Chat11",async(a)=>{
  console.log("ppppjjjjjjjjjjjjjj");
  
  console.log(a);
  
  try {
       let res=await axios.post(`http://localhost:3000/Chating`,a)
       console.log(res);
       return res.data
       
} catch (error) {
  console.log(error);
  
}
})

// /Clickable


export let userchat=createAsyncThunk("/userchat",async(a)=>{
  console.log("userchat");
  
  console.log(a);
  
  try {
       let res=await axios.post(`http://localhost:3000/Clickable`,a)
       console.log(res);
       return res.data
       
} catch (error) {
  console.log(error);
  
}
})


let userdata=createSlice(
  {
      name:"Chat",
      initialState:{
        data:[],
        user:[],
        Socketlist:{

        },

      
        chating:{
             data:[
              {
                chatter11:[],
                messages:[],
                _id:"",
                v:0

              }
             ],
             message:"success fully"
      },

    },


      reducers:{

        socketimage:(state,action)=>{
          console.log("Image");
          console.log(action.payload);
                state.user=action.payload

          
          


        },
         socketid:(state,action)=>{
          console.log("socketdddddd");
          
           console.log(action);
           state.Socketlist=action.payload
           
         },
         offline:(state,action)=>{
          console.log("offline");
          
            console.log(action);
            let a=current(state.Socketlist)
            console.log(a);
           delete state.Socketlist[action.payload]
          //   console.log("after");
          // //  console.log(a);
           
            
            
            
            console.log(current(state));
            
            // let a=state.Socketlist.filter((val,ind)=>{
            //     return val.
            // })
            
         },
         chat:(state,action)=>{
  console.log("hello");
  console.log(action);
   console.log(current(state));
   

if (state.chating.data.length!==0) {
  if (  state.chating.data[0].messages!==undefined) {
     state.chating.data[0].messages.push(action.payload);
  }
       
}else{
  console.log("good");
  state.chating={
    data:[{chatter11:[action.payload.sender,action.payload.receiver],
      messages:[action.payload],
      _id:"",
      v:0
  }]
}
  
}
    
   console.log(current(state));

  
  
         }
      },

      extraReducers:(builder)=>{


        builder.addCase(Setimage.fulfilled,(state,action)=>{
          // console.log(action);
          
          // console.log(state);
          
          // state.user=action.payload.data
          // console.log(current(state));
          
        })
        builder.addCase(User11.fulfilled,(state,action)=>{
          console.log("hhhhhhh");
          
          console.log(action);
          state.user=action.payload.data
          console.log(state);
          
          
        })
        builder.addCase(userchat.fulfilled,(state,action)=>{
          console.log("History");
          
               console.log(action.payload);
              state.chating=action.payload
               
        })
 builder.addCase(Chat11.fulfilled,(state,action)=>{
          console.log("History");
          
               console.log(action.payload);
              state.chating=action.payload
               
        })

      }
  }
   
)
export  let {socketid,offline,chat,socketimage}=userdata.actions

 let Store=configureStore({
    reducer:{
        Chat:userdata.reducer
    }
})

export default Store