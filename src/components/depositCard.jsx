import React from 'react'
import moneyBag from '../assets/cardIcons/moneybag.png'

export default function DepositCard(){
    return(
        <div id='deposit-card' className='grid text-center relative w-[225px] h-[225px] p-[20px] bg-[#131313] rounded-[10px] border-[2px] border-primary shadow-[2px_0px_20px_#EDC967]'>
            <img type='image/png'id='money-bag' alt='Money Bag Image' src={moneyBag} className='absolute top-[-30px] left-[30%] w-[40%] h-[40%] border-[3px] border-primary rounded-[30%] bg-white z-[990]'/>
            <div className='flex items-end justify-center w-[100%] h-[100%] min-[200px]:pt-[40%] min-[700px]:pt-[40%] border-[2px] rounded-[5px]'>
                <ul className='w-[100%] h-[100%] font-secondary min-[200px]:text-[.7rem] min-[700px]:text-[.8rem] text-white text-pretty'> A <span className='font-bold text-primary'>NON-REFUNDABLE</span> deposit of <span className='font-bold text-primary'>10$ USD REQUIRED</span> to book all services.  
                    <li id='cash-app' className='mt-[10%]'> CashApp: <span className='font-bold text-primary'>$zayttovenn</span></li>
                </ul>
            </div>
        </div>
    )

}