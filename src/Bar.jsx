
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaHome, FaHistory, FaUpload, FaUserFriends, FaBars } from "react-icons/fa";
import { MdLogout } from "react-icons/md";

export default function Sidebar99() {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "Home", icon: <FaHome /> },
    { name: "History", icon: <FaHistory /> },
    
    { name: "Upload", icon: <FaUpload /> },
    { name: "Follower", icon: <FaUserFriends /> },
     { name: "Logout", icon:<MdLogout />  },

  ];

  return (
    <div
      className={` h-[100%]  sm:h-[auto] ${
        isOpen ? "w-[300px]" : "w-[60px]"
      } bg-gray-900 text-white hidden sm:flex flex-col  shadow-lg transition-all duration-300`}
    >
      {/* Toggle Button */}
    <div className="sticket h-[100vh] w-[100%] sticky top-[0px] bg-gray-900 ">
  <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center ${isOpen?"px-[24px]":"px-[15px]"} py-3 space-x-3    mb-6`}
      >
                  <span className="text-xl"> <FaBars /></span>
          {isOpen && <span className="font-medium">Menu</span>}
         
      </button>

      {/* Menu Items */}
      {menuItems.map((item, index) => (
        <motion.div
          key={index}
          whileHover={{ scale: 1.05, x: 8 }}
          className={`flex items-center space-x-3 ${isOpen?"px-[24px]":"px-[15px]"} py-3 cursor-pointer rounded-lg hover:bg-gray-800 transition-all duration-300`}
        >
          <span className="text-xl">{item.icon}</span>
          {isOpen && <span className="font-medium">{item.name}</span>}
        </motion.div>
      ))}
    </div>
    </div>
  );
}
