import { React, useEffect } from 'react'

export default function GalleryAlert(props){

    const alertCard = document.getElementById('gallery-alert');

    const closeConfirmation = () => {
        alertCard.classList.toggle('hidden');
        props.setGalleryAlertActive(!props.galleryAlertActive);
    }

    useEffect(() => {

        if(props.galleryAlertActive){
            alertCard.classList.remove('hidden');
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            });
            setTimeout(() => {alertCard.classList.add('animate-inactiveConfirmation');}, 20000);
            setTimeout(() => {alertCard.classList.toggle('hidden'); props.setGalleryAlertActive(false);}, 21800);
        }

    }, [props.galleryAlertActive]);

    return(
        <div id='gallery-alert' className={`absolute hidden ${props.galleryAlertActive ? `block top-[120%] animate-activeConfirmation` : '_' } right-[10%] border-[1px] border-primary rounded-[10px] w-[250px] h-[125px] bg-slate-500 text-white z-[990]`}>
             <div id='x-button' className='absolute top-3 right-3'>
                    <button onClick={closeConfirmation} className=' text-primary hover:text-black'> X </button>
            </div>
            <div className='text-center font-bold text-primary'>
                    <h1 className='font-main text-4xl gradient-text animate-gradient text-transparent mt-[1%]'> TheZayEffect </h1>
                    <p className='mt-[5%]'> Sorry, this feature is not available right now! </p>
                </div> 
            <span className= {`absolute bottom-0 rounded-br-[9px] rounded-bl-[9px] left-0 bg-primary h-[10%] ${props.galleryAlertActive ? 'animate-activeBar' : '_'}`} />
        </div>
        
    );

    //Add Favicon To Each Page.
}