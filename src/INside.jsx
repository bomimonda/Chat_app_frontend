import React from 'react'
import Sidebar99 from './Bar'
import WatchmenClip from "./Short"
import History from './History'
import Profile from './Profile'
import ProfileCard from "./Follower"
import FileUpload from './Upload'
const INside = () => {


  return (
    <div className='h-[100%] flex w-[100%] bg-white'>
       
            <Sidebar99/>
        
        <div className="two w-[100%]">
      
             {/* <ProfileCard/> */}
             <FileUpload/>
                   {/* <Profile/> */}
           {/* <History/> */}
 
            {/* <WatchmenClip/> */}

        </div>
      
    </div>
  )
}

export default INside
