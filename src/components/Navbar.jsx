import React from 'react'
import HeadImage from './profilePicture.jsx'
import GallerAlert from './noGalleryAlert.jsx'
import { Link } from 'react-router-dom'
import { useState } from 'react'
/* Component being used on the Home Page */

export default function Navbar(){

    const menu = document.getElementById('navbar-menu');

    const [menuActive, setMenuActive] =  useState(false);
    const [galleryAlertActive, setGalleryAlertActive] = useState(false);

    const handleGalleryClick = () => {
        setGalleryAlertActive(!galleryAlertActive);
        handleMenu();
    }

    const handleMenu = () => {
        setMenuActive(!menuActive);
    }

    return(
        <nav id='navbar'>
            <div id = 'navbar-container' className = {`flex text-white justify-center w-[100%] min-w-[100%] h-[20vh] max-h-[20vh] ${menuActive ? '_' : 'shadow-[2px_0px_5px_#EDC967]'} sticky top-0 left-0 z-[999]`}> 
                <div id = 'navbar-content' className = 'flex items-center justify-between w-[95%]'>
                    <div id = 'image-containter' className = 'min-[200px]:hidden lg:flex justify-start items-center h-[100%] w-[25%]'>
                        <HeadImage />
                    </div>
                    <div id = "logo-container" className = 'flex items-center justify-center w-[50%] h-[100%] mx-auto min-[200px]:ml-[0%] lg:mr-[25%]'>
                        <h1 id = "logo-name" className = 'min-[200px]:text-[2.5rem] lg:text-[3.5em] text-primary font-main cursor-pointer' > <Link to='/Home'> TheZayEffect </Link></h1>
                    </div>
                    <div id = 'options-container' className = 'min-[700px]:hidden min-[850px]:block items-center md:w-[35%] h-[100%]'>
                        <ul id = 'options-content' className = {`min-[200px]:hidden md:flex items-center justify-between p-2.5 w-[100%] h-[100%] text-[1.25rem] font-secondary`}>
                            <li id = 'Home' className = 'hover:translate-y-[-.3rem] hover:text-primary cursor-pointer'> <Link to='/Home'> Home </Link> </li>
                            <li id = 'Book' className = 'hover:translate-y-[-.3rem] hover:text-primary cursor-pointer'> <Link to='/Book'> Book </Link> </li>
                            <li id = 'Gallery' /*onClick={handleGalleryClick}*/ className = 'hover:translate-y-[-.3rem] hover:text-primary cursor-pointer'> Gallery </li>
                        </ul>
                    </div>
                    <div id="menuContainer" className='min-[200px]:flex min-[850px]:hidden h-[100%] w-[5%] justify-center align-end text-center'>
                        <button onClick={handleMenu} className={`text-2xl ${menuActive ? 'text-primary' : 'text-white'}`}> X </button>
                        <div id='navbar-menu' className={`flex text-primary bg-[#131313] opacity-[.95] rounded-br-3xl rounded-bl-3xl absolute top-[100%] left-0 border-[1px] outline-none  w-[100%] h-[60vh] z-[999]
                        ${menuActive ? 'animate-slideIn' : 'hidden'}`}> 
                            <ul className='grid h-[100%] w-[100%] justify-center content-around p-5 text-white'> 
                                <li className='hover:translate-y-[-.3rem] hover:text-primary text-2xl cursor-pointer'> <Link to='/Home'> Home </Link></li>
                                <li className='hover:translate-y-[-.3rem] hover:text-primary text-2xl cursor-pointer'> <Link to='/Book'> Book </Link></li>
                                <li /*onClick={handleGalleryClick}*/ className='text-2xl cursor-pointer'> Gallery </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div id='gallery-alert-card-container'>
                <GallerAlert galleryAlertActive={galleryAlertActive} setGalleryAlertActive={setGalleryAlertActive}/>
            </div>
        </nav>
    );
}500