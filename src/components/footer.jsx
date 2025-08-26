import React from 'react'
import instagramLogo from '../assets/instagram.png'

export default function Footer() {

    return(
        <div id='footer' className='flex text-white justify-between items-center w-[100%] h-[100%] border-t-[.05px]'>
            <div className='w-[30%]'>
                <h1 className='pl-[1%] text-slate-500 text-[.5rem]'> &copy; Micah Thompson 2024 </h1>
                <h1 className='pl-[1%] text-slate-500 text-[.5rem]'> Need a website for YOUR business? <span className='underline cursor-pointer'><a href='mailto: micah18thompson@gmail.com'> CLICK HERE </a></span> </h1>
            </div>
            <div className='flex justify-end items-center w-[20px] h-[20px] mr-[2%]'>
                <img src={instagramLogo} className='w-[100%] h-[100%] hover:translate-y-[-.1rem] cursor-pointer' />
            </div>
        </div>

    )

}