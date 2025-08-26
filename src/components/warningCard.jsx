import React from 'react'
import warningImage from '../assets/cardIcons/warning.png'

export default function WarningCard(){
    return(
        <div id='deposit-card' className='flex items-center justify-center text-center relative w-[225px] h-[225px] p-[20px] bg-[#131313] rounded-[10px] border-[2px] border-primary shadow-[2px_0px_20px_#EDC967]'>
            <img type='image/png'id='money-bag' alt='Money Bag Image' src={warningImage} className='absolute top-[-30px] left-[30%] w-[40%] h-[40%] border-[3px] border-primary rounded-[30%] bg-white z-[990]'/>
            <div className='flex items-end justify-center w-[100%] h-[100%] min-[200px]:pt-[40%] min-[700px]:pt-[20%] border-[2px] rounded-[5px]'>
                <ul className=' w-[100%] h-[100%] text-white font-secondary min-[200px]:text-[.7rem] min-[700px]:text-[.8rem] text-pretty'> Hair<span className='font-bold text-primary'> MUST</span> be dropped off <span className='font-bold text-primary'>1-3 DAYS PRIOR</span> to appointment.  
                    <li id='cancellation' className='mt-[10%]'> <span className='font-bold text-primary'>*</span>Failure to do so will result in <span className='font-bold text-primary'>APPOINTMENT CANCELLATION.</span> </li>
                </ul>
            </div>
        </div>

    )

}