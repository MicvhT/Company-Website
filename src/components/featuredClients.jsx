import React, { useEffect } from 'react'
import { useState } from 'react'
import img1 from '../assets/featureClients/client.jpg'
import img2 from '../assets/featureClients/client1.jpg'
import img3 from '../assets/featureClients/client2.jpg'
import img4 from '../assets/featureClients/client3.jpg'
import img5 from '../assets/featureClients/client4.jpg'
import Arrow from '../assets/arrow.png'

export default function FeaturedClients(){
    let images = [img1, img2, img3, img4, img5]; 
    let [imageIndex, setImageIndex] = useState(0);
    const [activeFeature, setActiveFeature] = useState(false);
    const imageOne = document.getElementById('image-one');
    const imageTwo = document.getElementById('image-two');
    const imageThree = document.getElementById('image-three');

    const clients = document.getElementById('featured-clients');

    function updateImages(imageIndex){
        const displayedImage = imageIndex % (images.length-1);
        const displayedImageTwo = (imageIndex+1) % (images.length-1);
        const displayedImageThree = (imageIndex+2) % (images.length-1);
        imageOne.src = images[displayedImage];
        imageTwo.src = images[displayedImageTwo];
        imageThree.src = images[displayedImageThree];

    }


    function upImage(){
        if(imageIndex >= images.length-1){
            setImageIndex(prevIndex => imageIndex = 1);
        }
        else{
            setImageIndex(prevIndex => imageIndex+1);
        }
        updateImages(imageIndex);
    }

    function downImage(){
        if(imageIndex <= 0){
            setImageIndex(prevIndex => images.length-2);
        }
        else{
            setImageIndex(prevIndex => imageIndex-1);
        }
        updateImages(imageIndex);
    }

    const handleFeatureClick = () => {
        setActiveFeature(!activeFeature);
        console.log(activeFeature);
    }

    return (

        <div id='featured-clients' className={`absolute left-[-290px] ${activeFeature ?  'top-[25%] animate-featureOn' : '_'} top-[20%] min-[200px]:w-[155px] md:w-[275px] min-[200px]:h-[450px] md:h-[605px] border-[5px] border-primary rounded-[10px] shadow-[2px_0px_20px_#EDC967] z-[990]`}>
            <div id='up-arrow-container' className = 'flex justify-end items-center p-[15px] w-[100%] h-[10%] absolute z-[990]'>
                <div id='up-arrow-content' onClick = {upImage} className='flex items-center justify-center absolute w-[30px] h-[30px] rounded-[50%] border-[1px] border-white bg-slate-600 opacity-50 cursor-pointer hover:bg-slate-400 active:translate-y-[.3rem]'>
                    <img id='up-arrow' src = {Arrow} className='w-[50%] h-[100%] rotate-180'/>
                </div>
            </div>
            <div id='down-arrow-container' className='flex justify-end items-center p-[15px] w-[100%] h-[10%] bottom-0 absolute z-[990]'>
                <div id='down-arrow-content' onClick = {downImage}className='flex items-center justify-center w-[30px] h-[30px] rounded-[50%] border-[1px] border-white bg-slate-600 opacity-50 cursor-pointer hover:bg-slate-400 active:translate-y-[.3rem]'>
                        <img id='down-arrow' src = {Arrow} className='w-[50%] h-[100%]'/>
                </div>
            </div>
            <button onClick={handleFeatureClick} className='w-[50px] h-[100px] opacity-[.75] absolute right-[-55px] top-[50%] border-[1px] rounded-r-lg border-r-white border-l-0 bg-primary hover:bg-slate-500 hover:text-black hover:border-primary hover:opacity-[.2] text-white z-[990]'>
                {`${activeFeature ? '←' : '→' }`}
            </button>
            <div id='featured-container' className ='flex-col items-center justify-center w-[100%] h-[100%]'>
                <div id='slot-one' className='flex w-[100%] h-1/3 border-[2px] border-primary'>
                    <img src={images[0]} id='image-one' alt = 'Featured Client' className='w-[100%]'/>
                </div>
                <div id='slot-two' className='flex w-[100%] h-1/3 border-[2px] border-primary'>
                    <img src={images[1]} id='image-two' alt = 'Featured Client' className='w-[100%]'/>
                </div>
                <div id='slot-three' className='flex w-[100%] h-1/3 border-[2px] border-primary'>
                    <img src={images[2]} id='image-three' alt = 'Featured Client' className='w-[100%]'/>
                </div>
            </div>
        </div>
    )

}