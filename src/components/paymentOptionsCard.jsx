import React from 'react'
import creditImage from '../assets/cardIcons/credit-card.png'

export default function PaymentCard(){
    return(
        <div id='deposit-card' className='flex items-center justify-center text-center relative w-[225px] h-[225px] p-[20px] bg-[#131313] rounded-[10px] border-[2px] border-primary shadow-[2px_0px_20px_#EDC967]'>
            <img type='image/png'id='money-bag' alt='Money Bag Image' src={creditImage} className='absolute top-[-30px] left-[30%] w-[40%] h-[40%] border-[3px] border-primary rounded-[30%] bg-white z-[990]'/>
            <div className='flex items-end justify-center w-[100%] h-[100%] min-[200px]:pt-[30%] min-[700px]:pt-[20%] border-[2px] rounded-[5px]'>
                <ul className='w-[100%] h-[100%] text-white font-secondary min-[200px]:text-[.7rem] min-[700px]:text-[.8rem] text-pretty'> I <span className='font-bold text-primary'>ONLY</span> accept payment through:  
                    <li id='zelle' className='mt-[10%]' > Zelle </li>
                    <li id='apple-pay' > ApplePay </li>
                    <li id='cash-app' > CashApp </li>
                    <li id='cash' > Cash </li>
                </ul>
            </div>
        </div>

    )

}