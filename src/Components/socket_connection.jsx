// socket.js
import { io } from "socket.io-client";

export const socket = io("http://localhost:3000");

//  export   let socket=useMemo(()=>{
//   return io(`http://localhost:3000`)
// },[])