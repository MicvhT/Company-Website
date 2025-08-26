import React from 'react';

export default function RulesListMobile(){

    return(

        <div className='w-full h-full flex flex-col justify-start p-2'>
            <h1 className='block text-center w-full text-[3rem] gradient-text animate-gradient text-transparent font-main h-[50px]'> Additional Policies ! </h1>
            <div className='block justify-center mt-[2.5%]'>
                <h1 className='block text-center font-bold font-secondary bg-gradient-to-r from-white to-primary text-transparent bg-clip-text'> Deposit Information </h1>
                <p className='text-[.8rem] mt-[1%] text-white text-center'> 
                    A <span className='font-bold text-primary'>NON-REFUNDABLE</span> deposit of <span className='font-bold text-primary'>10$ USD REQUIRED</span> to book all services .  
                </p>
                <p className='text-white text-center text-sm font-secondary mt-[1%]'> CashApp: <span className='font-bold text-primary'>$zayttovenn</span> </p>
            </div>
            <div className='block justify-center mt-[2.5%]'>
                <h1 className='block text-center font-bold font-secondary bg-gradient-to-r from-white to-primary text-transparent bg-clip-text'> Warning Information </h1>
                <p className='text-[.8rem] mt-[1%] text-white text-center'> 
                    Hair<span className='font-bold text-primary'> MUST</span> be dropped off <span className='font-bold text-primary'>1-3 DAYS PRIOR</span> to appointment.
                </p>
                <p className='text-white text-center text-sm font-secondary mt-[1%]'> <span className='font-bold text-primary'>*</span>Failure to do so will result in <span className='font-bold text-primary'>APPOINTMENT CANCELLATION</span> .  </p>
            </div>
            <div className='block justify-center mt-[2.5%]'>
                <h1 className='block text-center font-bold font-secondary bg-gradient-to-r from-white to-primary text-transparent bg-clip-text'> Payment Information </h1>
                <p className='text-[.8rem] mt-[1%] text-white text-center'> 
                    I <span className='font-bold text-primary'>ONLY</span> accept payment through:  
                </p>
                <ul className='flex text-white justify-around px-[2rem] min-[800px]:py-0 min-[1000px]:py-[1rem] mt-[1%]'>
                    <li className='font-bold text-primary italic'> <span className='text-white'>• </span>Zelle </li>
                    <li className='font-bold text-primary italic'> <span className='text-white'>• </span>Apple Pay </li>
                    <li className='font-bold text-primary italic'> <span className='text-white'>• </span>CashApp </li>
                    <li className='font-bold text-primary italic'> <span className='text-white'>• </span>Cash </li>
                </ul>
            </div>
        </div>
    );

}