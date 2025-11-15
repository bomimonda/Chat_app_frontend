import React from "react";
import { FaHeart, FaComment } from "react-icons/fa";
import ProfileCard from "./Follower";
const Profile = () => {
  const stories = [
    { id: 1, img: "https://randomuser.me/api/portraits/women/65.jpg" },
    { id: 2, img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 3, img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 4, img: "https://randomuser.me/api/portraits/men/50.jpg" },
    { id: 5, img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 6, img: "https://randomuser.me/api/portraits/men/76.jpg" },
    { id: 2, img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 3, img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 4, img: "https://randomuser.me/api/portraits/men/50.jpg" },
    { id: 5, img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 6, img: "https://randomuser.me/api/portraits/men/76.jpg" },
    { id: 3, img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 4, img: "https://randomuser.me/api/portraits/men/50.jpg" },
    { id: 5, img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 6, img: "https://randomuser.me/api/portraits/men/76.jpg" },
  ];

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
    <div>

        <ProfileCard/>
      <div className="bg-white pt-[30px] pb-[50px] overflow-hidden text-white min-h-screen mx-[10px]">
        {/* Stories */}
        <div className="flex flex-col flex-wrap   w-[100%] space-x-4  pb-4">
          <h1 className="text-black text-[30px] pl-[25px] mb-[20px] font-sans font-semibold">
            Short
          </h1>

          <div className="profile  w-[200%]  flex-wrap    py-[30px] flex">
           
            <div className="covp w-[100%] flex">
              {stories.map((story) => (
                <div key={story.id} className="flex    flex-col items-center">
                  <img
                    src={story.img}
                    alt="story"
                    className="w-[100px] h-[100px]  mx-[10px] rounded-full border-2 border-pink-500 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex justify-between items-center ">
          <h2 className="text-xl pl-[20px] pb-[20px] text-black font-semibold">
            Reels
          </h2>
        </div>

        {/* Feed */}
        <div className="grid  grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
    </div>
  );
};

export default Profile;
