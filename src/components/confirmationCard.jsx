import React from 'react'
import { useEffect } from 'react'
 
export default function ConfirmationCard(props){

    const confirmationCard = document.getElementById('confirmation-card');

    const closeConfirmation = () => {
        confirmationCard.classList.toggle('hidden');
        props.setConfirmationActive(!props.confirmationActive);
    }

    // const handleActive = () => {
    //     props.setConfirmationActive(!props.confirmationActive);
    // }//This is for when the confirmation card is hidden and you want to test it.

    useEffect(() => {

        if(props.confirmationActive){
            confirmationCard.classList.remove('hidden');
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            });
            setTimeout(() => {confirmationCard.classList.add('animate-inactiveConfirmation');}, 20000);
            setTimeout(() => {confirmationCard.classList.add('hidden'); props.setConfirmationActive(false);}, 21800);
        }

    }, [props.confirmationActive]);

    return(

        <>
            <div id='confirmation-card'className={`absolute hidden ${props.confirmationActive ? `top-[25%] animate-activeConfirmation` : '_' } text-primary shadow-[2px_0px_10px_#EDC967] bg-slate-500 rounded-[10px] border-[1.25px] border-primary w-[400px] h-[150px] p-4 z-[999] cursor-pointer`} >
                <div id='x-button' className='absolute top-3 right-3'>
                    <button onClick={closeConfirmation} className=' text-primary hover:text-black'> X </button>
                </div>
                <div className='text-center font-bold'>
                    <h1 className='font-main text-4xl gradient-text animate-gradient text-transparent'> TheZayEffect </h1>
                    <h1 className='text-sm mt-2'> Your appointment has been confirmed! </h1>
                    <p className='text-sm'> Thank you for booking <span className='italic'>{props.customerName}</span>, please remember to send your deposit! See you soon! </p>
                </div>
                <span className= {`absolute bottom-0 rounded-br-[9px] rounded-bl-[9px] left-0 bg-primary h-[10%] ${props.confirmationActive ? 'animate-activeBar' : '_'}`} />
            </div>
            {/* <div onClick={handleActive} className='absolute border-[1px] top-[50%] left-[10%] cursor-pointer'> Test Confirmation: {`${props.confirmationActive ? 'true' : 'false'}`}</div>
            Testing customer confirmation box. */}
        </>

    )


}