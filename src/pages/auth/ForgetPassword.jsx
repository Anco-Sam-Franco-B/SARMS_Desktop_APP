import React, { useState } from 'react'
import { Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import AppVersion from '../../components/AppVersion'
import { useToast } from '../../context/useToast'
import SendOTP from './SendOTP'
import useModel from '../../store/modelStore'
import api from '../../services/api'
import LOGO from '../../assets/logo.png'

function ForgetPassword() {
    const { success, warning, error}=useToast()
    const { foundModel, setFoundModel }=useModel()

    const [form, setForm]=useState({
        email: '',
      })
    const HandleFindEmail=()=>{
        if(form.email=== "") return warning("Email is required!",{title: "Forget Passwrod", description: "Email can't be empty, because could be used to findout your account", duration: 2000})
        api.post('/auth/find-account', form)
        .then(res=>{
          setFoundModel(true), success(res.data.message,{title: 'Success'})
        })
        .catch(err=>{
          return setFoundModel(false), error(err.data.message,{title: 'Finding account error'})
        })
    }


  return (
    <div className='w-full relative h-screen bg-white flex gap-3 flex-col items-center justify-center overflow-hidden'>
      {
        foundModel && (
          <SendOTP email={form.email} />
        )
      }

        {/* <h1 className="w-[50%] bg-gradient-to-r from-[#002049] via-blue-600 to-cyan-400 bg-clip-text text-transparent text-6xl font-extrabold tracking-tight text-center">
          Student Academics & Records Management System
        </h1> */}

        <div className="flex relative z-10 flex-col gap-5 items-center">
          <img src={LOGO} alt="" className="w-32 m-auto" />
          <h1 className='bg-gradient-to-r from-[#002049] via-blue-600 to-cyan-400 bg-clip-text text-transparent text-6xl font-extrabold tracking-tight'>Forget Password</h1>
          <p className="text-gray-900 font-bold">Provide your email account in order to reset your account password.</p>
          <div className="flex items-center gap-2 backdrop-blur-md p-2 border border-gray-300 rounded-xl w-96">
            <Mail className='text-blue-600 ' />
            <input type="text" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} placeholder='Email Address' className='w-full bg-transparent border-none text-gray-800 outline-none' />
          </div>

          
          <button
            type="submit"
            className="
              w-96 rounded-xl
              bg-gradient-to-r from-blue-600 to-blue-900
              px-4 py-3
              text-sm font-semibold text-white
              shadow-lg shadow-blue-600/20
              transition-all duration-300 ease-in-out
              hover:-translate-y-0.5
              hover:from-blue-700 hover:to-indigo-900
              hover:shadow-xl hover:shadow-blue-600/30
              active:translate-y-0 active:scale-[0.98]
              focus-visible:outline-none
              focus-visible:ring-4 focus-visible:ring-blue-500/30
              disabled:cursor-not-allowed disabled:opacity-60
            "
            onClick={HandleFindEmail}
          >
            Find email account
          </button>
            <div className="flex gap-2 text-xs flex-1 flex-row items-center text-blue-400">
                <span className="w-14 ring-1 rounded-md h-0"></span> 
                    Or
                <span className="w-14 ring-1 rounded-md h-0"></span>
            </div>
            <Link to="/" className='text-sm font-medium text-slate-600 transition-colors group-hover:text-blue-600 dark:text-slate-300 dark:group-hover:text-blue-400 hover:text-blue-400'>I remember my account passowrd, <span className='text-blue-500'>Login</span> ?</Link>
        </div>
          <div className="w-[200px] h-[500px] border-4 top-14 bg-gradient-to-br from-blue-600 to-blue-900  -right-14 border-blue-500 absolute rounded-full shadow-lg"></div>

          <div className="w-[200px] h-[500px] border-4 bottom-14 bg-gradient-to-br from-blue-600 to-blue-900  -left-14 border-blue-500 absolute rounded-full shadow-lg"></div>

          <div className="w-[500px] h-[500px] border-4 -top-44 bg-gradient-to-br from-blue-600 to-blue-900  -right-24 border-blue-500 absolute rounded-full shadow-lg"></div>
        <div className="w-[500px] h-[500px] border-4 -bottom-44  bg-gradient-to-br from-blue-600 to-blue-900  -left-24 border-blue-500 absolute rounded-full"></div>
        <AppVersion/>
    </div>
  )
}

export default ForgetPassword
