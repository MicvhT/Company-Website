import React from 'react';
import HeadImage from './profilePicture.jsx'
import WarningCard from './warningCard.jsx';
import PaymentCard from './paymentOptionsCard.jsx';
import DepositCard from './depositCard.jsx';
import RulesListMobile from './rulesListMobile.jsx';

export default function Policies(){

    return(
        <>
        <div id='introduction-policies' className='block text-center justify-center items-center w-[100%] h-[150%] bg-[#141414] text-white text-pretty'>
            <div id='introduction-content' className='flex mt-[5%] align-center items-center w-[80%] h-[25%] mx-auto'>
                <div id='head-image' className='w-[30%] h-[50%] flex justify-center items-center'>
                    <HeadImage />
                </div>
                <div id='introduction' className=' w-[70%] h-[50%] py-4'>
                    <p className='w-[90%] mx-auto'>Hi, I'm Zay, and welcome to <span className='font-main text-primary text-2xl'>TheZayEffect</span>. I'm based in the San Marcos and Austin area, with over 4 years of experience in the hair business.
                        My goal is to ensure that my clients have <span className='text-primary font-bold'>THE BEST</span> experience when getting a hair install from me. </p>
                    <h1 className= 'mt-[5%] before:content-["📍"]'> Located in San Marcos, TX </h1> 
                </div>
            </div>
            <div id='policies-content' className='mx-auto w-[90%] h-[50%]'>
                <h1 className='font-main min-[650px]:mt-[7.5%] min-[200px]:mt-[15%] my-auto gradient-text animate-gradient text-transparent text-[2.5rem] tracking-widest'> Please Read Before Booking ! </h1>
                <ul id='policies' className='w-[80%] m-auto'>
                    <h1 className='font-bold font-secondary bg-gradient-to-r from-white to-primary inline-block text-transparent bg-clip-text mt-[3%]'>
                        Cancellation & Rescheduling</h1>
                    <li className='text-[.8rem] mt-[1%]'>
                        You can <span className='text-primary font-bold'> CANCEL </span> or <span className='text-primary font-bold'> RESCHEDULE </span>
                        at least <span className='text-primary font-bold'> 48 HOURS BEFORE </span> your appointment.
                    </li>
                    <h1 className='mt-[2.5%] font-bold font-secondary bg-gradient-to-r from-white to-primary inline-block text-transparent bg-clip-text'>Late Policy</h1>
                    <li className='text-[.8rem] mt-[1%]'>
                        Please be on time to your appointment, there is a <span className='text-primary font-bold'> 15 MINUTE GRACE PERIOD </span>. Beyond that,
                        a <span className='text-primary font-bold'> $10 LATE FEE </span> will be applied to your service. If you are <span className='text-primary font-bold'> 20 MINUTES LATE </span>
                        or more, your appointment will be <span className='text-primary font-bold'> CANCELLED </span>.
                    </li>
                </ul>
                <div className='min-[200px]:hidden lg:flex justify-between items-start h-[50%] min-[200px]:p-[0px] min-[600px]:p-10 mt-[10%]'>
                <WarningCard />
                <PaymentCard />
                <DepositCard />
            </div>
            <div className='lg:hidden min-[200px]:block mt-[10%]'>
                <RulesListMobile />
            </div>
            </div>
        </div>
        </>
    );
}