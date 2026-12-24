import React, { useContext, useState } from 'react'
import { dataContext } from '../context/userContext'
import axios from "axios"
function Signup() {
  let {serverUrl}=useContext(dataContext)
  let [Email,setEmail]=useState(null)
  let [Password,setPassword]=useState(null)
const handleLogin= async (e)=>{
e.preventDefault()
try {
  let data= await axios.post(serverUrl + "/api/login", {
    Email,
    Password
  },{withcredentials:true})
  console.log(data);
  
} catch (error) {
  console.log(error.response?.data);
  
}
}
  return (
    <div className='w-full min-h-screen  justify-center flex bg-black items-center'>
     <div className='w-[90%] max-w-[500px] min-h-[600px] bg-amber-200 flex-col flex justify-center items-center gap-[20px] p-6'>
  <h1 className='text-black text-3xl font-bold'>Login</h1>
 
  <form className='w-[100%]  flex-col flex items-center justify-center gap-[15px] ' onSubmit={handleLogin}>
    
    <input type='text' placeholder='E-mail' className='w-[90%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Email} onChange={(e)=>setEmail(e.target.value)}/>
    <input type='text' placeholder='Password' className='w-[90%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Password} onChange={(e)=>setPassword(e.target.value)}/>
     <button className='text-gray-500 bg-white w-[30%] h-[50px] rounded-3xl cursor-pointer'>Login</button>
  </form>
  
     </div>
     
    </div>
  )
}

export default Signup