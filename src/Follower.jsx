import React from "react";

export default function ProfileCard() {
  return (
    <div className=" text-black h-[400px] box-border pt-[50px] flex flex-col items-center justify-center p-6">
      {/* Profile Image */}
      <div className="w-[150px] h-[150] rounded-full border-4 border-pink-500 overflow-hidden">
        <img
          src="https://randomuser.me/api/portraits/women/44.jpg"
          alt="profile"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Name & Username */}
      <div className="mt-4 text-center">
        <h2 className="text-[25px] font-semibold">Michaelle Jong</h2>
        <p className="text-gray-400 text-[19px]">@mi-jong</p>
      </div>

      {/* Stats */}
      <div className="flex justify-around w-full max-w-xs mt-6">
        <div className="text-center">
          <p className="font-semibold text-[25px]">46</p>
          <p className="text-gray-400 text-[17px]">Posts</p>
        </div>
        <div className="text-center">
          <p className="font-semibold text-[25px]">2.8k</p>
          <p className="text-gray-400 text-[17px]">Followers</p>
        </div>
        <div className="text-center">
          <p className="font-semibold text-[25px] ">526</p>
          <p className="text-gray-400 text-[17px]">Following</p>
        </div>
      </div>
    </div>
  );
}
