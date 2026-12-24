import React, { useContext, useState,  } from 'react'
import dp from "../assets/dp.webp"
import { dataContext } from '../context/userContext'
import axios from "axios"
import {useNavigate} from "react-router-dom"
import { useRef } from 'react'
function Signup() {
  
  let {serverUrl}=useContext(dataContext)
  let navigate=useNavigate()
  let [Firstname,setFirstname]=useState(null)
  let [Lastname,setLastname]=useState(null)
  let [Username,setUsername]=useState(null)
  let [Email,setEmail]=useState(null)
  let [Password,setPassword]=useState(null)
 
  let file=useRef(null)
const handleSignup= async (e)=>{
e.preventDefault()
try {
  let data= await axios.post(serverUrl + "/api/signup", {
    Firstname,
    Lastname,
    Username,
    Email,
    Password
  },{withcredentials:true})
  console.log(data);
  
} catch (error) {
  console.log(error.message);
  
}
}
 let [frontendImage,setfrontendImage]=useState(dp)
    let [backendImage,setbackendImage]=useState(null)
function handleImage (e) {
console.log(e)
let file=e.target.files[0]
  setbackendImage(file)
  let Image=URL.createObjectURL(file)
  setfrontendImage(Image)
}
  return (
    <div className='w-full min-h-screen  justify-center flex bg-black items-center'>
     <div className='w-[90%] max-w-[500px] min-h-[600px] bg-amber-200 flex-col flex justify-center items-center gap-[20px] p-6'>
  <h1 className='text-black text-3xl font-bold'>Sign up</h1>
 
  <form className='w-[100%]  flex-col flex items-center justify-center gap-[15px] ' onSubmit={handleSignup}>
    <input type="file" hidden ref={file} onChange={handleImage}/>
    <div className='w-[100px] h-[100px] rounded-full  flex justify-center items-center bg-white overflow-hidden  relative border-2 border-white shrink-0'>
    <img src={frontendImage} alt="Avatar" className='w-[100%] h-[100%] object-cover' />
    <div className='w-[100%] h-[100%] bg-black absolute  text-white flex justify-center items-center top-0 opacity-0 hover:opacity-50 cursor-pointer text-3xl' onClick={()=>{file.current.click()}}>+</div>
  </div>
<div className='w-[90%] h-[50px]   flex justify-center items-center gap-[20px] rounded-lg '>
    <input type='text' placeholder='First Name' className='w-[50%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Firstname} onChange={(e)=>setFirstname(e.target.value)}/>
    <input type='text' placeholder='Last Name' className='w-[50%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Lastname} onChange={(e)=>setLastname(e.target.value)}/>
    </div>
    <input type='text' placeholder='Username' className='w-[90%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Username} onChange={(e)=>setUsername(e.target.value)}/>
    <input type='text' placeholder='E-mail' className='w-[90%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Email} onChange={(e)=>setEmail(e.target.value)}/>
    <input type='text' placeholder='Password' className='w-[90%] h-[50px] px-[20px] bg-white outline-none border-none rounded-lg 'value={Password} onChange={(e)=>setPassword(e.target.value)}/>
     <button className='text-gray-500 bg-white w-[30%] h-[50px] rounded-3xl cursor-pointer hover:bg-amber-50'>Signup</button>
     <p className='text-black cursor-pointer  hover:bg-amber-200' onClick={()=>navigate("/login") }>Already have an account? <span className='text-[#56c7f8]'>Login</span></p>
  </form>
  
     </div>
     
    </div>
  )
}

export default Signup
