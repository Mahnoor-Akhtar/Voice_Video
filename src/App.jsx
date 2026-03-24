import React from 'react'
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useEffect,useRef } from 'react';

export default function App() {

  const zpRef = useRef(null);
  const userID = "User" + Math.floor(Math.random() * 10000); 
const userName = "Haris_" + userID;
const appID = 510916755;
const serverSecret = "9abe6bdafe810750a5bfd9af6d10f80c";
const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(appID, serverSecret,null, userID, userName);
useEffect(()=>{
const zp = ZegoUIKitPrebuilt.create(TOKEN);
zp.addPlugins({ ZIM });
zpRef.current = zp;
},[TOKEN])

function invite(callType) {
   const targetUser = {
        userID:prompt("Enter the user ID you want to call:"),
        userName:prompt("Enter the user name you want to call:")
    };
   zpRef.current.sendCallInvitation({
    callees: [targetUser],
    callType: callType,
    timeout: 60, // Timeout duration (second). 60s by default, range from [1-600s].
   }).then((res) => {
    console.warn(res);
   })
   .catch((err) => {
   console.warn(err);
   });
}

  return (
    <div className='w-full h-screen bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center'>
      <div className="w-[500px] h-[400px] bg-black border-2 border-[#675b5b] flex justify-center items-center flex-col gap-5 rounded-lg">
        <h2 className='text-white text-[20px]'><span className='text-blue-500'>UserName: </span>{userName}</h2>
        <h2 className='text-white text-[20px]'><span className='text-blue-500'>UserId: </span>{userID}</h2>

        <button className='bg-blue-500 hover:bg-blue-700 cursor-pointer text-white font-bold py-2 px-4 rounded' onClick={()=>{invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}}>
          Voice Call
        </button>
        <button className='bg-green-500 hover:bg-green-700 cursor-pointer text-white font-bold py-2 px-4 rounded' onClick={()=>{invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}}>
          Video Call
        </button>
      </div>
    </div>
  )
}
