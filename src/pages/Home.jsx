import React from 'react';
import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Policies from '../components/policies';
import Footer from '../components/footer';
import FeaturedClients from '../components/FeaturedClients';
/* Component being used on App.jsx */


/* Sets The Title of the Webpage */
function setTitle() {
    useEffect(() => {
      document.title = 'Home';
      const defaultFavicon = document.createElement('link');
      defaultFavicon.rel = 'icon';
      defaultFavicon.href = './src/assets/chosenFavicon.png';
      document.head.appendChild(defaultFavicon);

    return () => {
      document.title = 'The Zay Effect';
      document.head.removeChild(defaultFavicon);
    };
    
    }, []);
  }

export default function Home(){
  setTitle();
    return (
        <>
        <div id = 'main-content' className = 'bg-[#141414] w-screen h-screen'>
            <div id = 'navbar' className='sticky top-0 left-0 z-[999] bg-[#131313]'>
              <Navbar />
            </div>
            <div id='main-body' className='block bg-[#141414] w-[100%] h-[100%]'>
              <div id='main-body-content' className='block overflow-scroll w-[100%] h-[100%]'>
                <Policies />
              </div>
            </div>
            <div className='relative bottom-0 left-0 h-[20%] bg-[#141414]'>
                <Footer />
            </div>
        </div>
        <div>
            <FeaturedClients />
        </div>
        </>
    );
}
