import React from 'react'
import { FaHeart, FaComment } from "react-icons/fa";
const History = () => {
    
  const posts = [
    {
      id: 1,
      user: "C4r0l1n3",
      img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      likes: 218,
      comments: 12,
    },
    {
      id: 2,
      user: "Piotr.zyla",
      img: "https://images.pexels.com/photos/164936/pexels-photo-164936.jpeg",
      likes: 148,
      comments: 7,
    },
    {
      id: 3,
      user: "Timi.Zajc",
      img: "https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg",
      likes: 311,
      comments: 24,
    },
    {
      id: 1,
      user: "C4r0l1n3",
      img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
      likes: 218,
      comments: 12,
    },
    {
      id: 2,
      user: "Piotr.zyla",
      img: "https://images.pexels.com/photos/164936/pexels-photo-164936.jpeg",
      likes: 148,
      comments: 7,
    },
    {
      id: 3,
      user: "Timi.Zajc",
      img: "https://images.pexels.com/photos/1674752/pexels-photo-1674752.jpeg",
      likes: 311,
      comments: 24,
    },
  ];

  return (
    <div className='pb-[50px]'>
        <div className="h1 pl-[30px] py-[35px] text-[25px] font-semibold font-sans">
            History
        </div>

         {/* Feed */}
                <div className="grid  px-[20px] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="bg-gray-800 rounded-2xl overflow-hidden shadow-lg"
                    >
                      <img
                        src={post.img}
                        alt="post"
                        className="w-full h-64 object-cover"
                      />
                      <div className="p-4">
                        <p className="font-semibold">{post.user}</p>
                        <div className="flex justify-between items-center mt-2 text-gray-400">
                          <span className="flex items-center space-x-2">
                            <FaHeart className="text-red-500" />{" "}
                            <span>{post.likes}</span>
                          </span>
                          <span className="flex items-center space-x-2">
                            <FaComment /> <span>{post.comments}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
      
    </div>
  )
}

export default History
