import React from "react";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import BookingOptions from "../components/bookingOptions";
import Footer from "../components/footer";

/* Sets The Title and Favicon of the Webpage */
function setTitle() {
    useEffect(() => {
        document.title = 'Booking';
        const faviconLink = document.createElement('link');
        faviconLink.rel = 'icon';
        faviconLink.href = './src/assets/bookingFavMedium.png';
        document.head.appendChild(faviconLink);
    return () => {
        document.title = 'The Zay Effect';
        document.head.removeChild(faviconLink);
    };
    
    }, []);
}

// Component Being Used on App.jsx Booking Page
export default function Booking(){
    setTitle();
    return(
    <>
    <div id = 'main-content' className = 'bg-[#141414] w-screen h-screen'>
        <div className='sticky block top-0 left-0 z-[999] bg-[#131313]'>
            <Navbar />
        </div>
        <div className='block overflow-scroll items-center justify-start bg-[#141414] text-white w-full h-[150%] pt-[2%]'>
            <BookingOptions />
        </div>
        <div className='relative block bottom-0 left-0 h-[20%] bg-[#141414] border-green-700'>
            <Footer />
        </div>
    </div>


    </>);


}