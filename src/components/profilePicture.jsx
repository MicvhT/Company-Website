import React from 'react'
import image1 from '../assets/zainab.jpg'
/* Component being used in the Navbar */

export default function HeadImage(){
    return(
        <div id = 'profile-picture' className='flex items-center justify-center bg-primary border-primary border-[4px] w-[110px] h-[110px] rounded-[50%]'>
            <img id = 'profile-image' className = 'w-[100%] h-[100%] rounded-[50%]' src = {image1} alt = 'Profile Picture' />
        </div>
    );

}