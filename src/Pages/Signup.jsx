import React from 'react'
import dp from "../assets/dp.webp"
function Signup() {
  return (
    <div className='w-full h-[100%]  justify-center flex bg-black items-center'>
     <div className='w-[90%] max-w-[500px] h-[600px] bg-amber-200 flex-col flex justify-center items-center gap-[20px]'>
  <h1 className='text-black text-3xl font-bold'>Sign up</h1>
  <div className='w-[100px] h-[100px] rounded-full bg-white overflow-hidden  relative border-2 border-white '>
    <img src={dp} alt="" className='w-[100%] h-[100%]' />
    <div className='w-[100%] h-[100%] bg-black absolute top-0 opacity-0 hover:opacity-50 cursor-pointercd'></div>
  </div>
  <form className='w-[100%]  flex-col flex item-center justify-center gap-[15px] pl-[30px]'>
    
<div className='w-[90%] h-[50px]   flex justify-center items-center gap-[20px] rounded-lg '>
    <input type='text' placeholder='First Name' className='w-[50%] h-[50px] pl-[20px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]'/>
    <input type='text' placeholder='First Name' className='w-[50%] h-[50px] pl-[20px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]'/>
    </div>
    <input type='text' placeholder='Username' className='w-[90%] h-[50px] pl-[20px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]'/>
    <input type='text' placeholder='E-mail' className='w-[90%] h-[50px] pl-[20px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]'/>
    <input type='text' placeholder='Password' className='w-[90%] h-[50px] pl-[20px] bg-white outline-none border-none rounded-lg px-[10px] py-[5px]'/>
  </form>
  <button className='text-gray-500 bg-white w-[30%] h-[50px] rounded-3xl cursor-pointer'>Signup</button>
     </div>
     
    </div>
  )
}

export default Signup
