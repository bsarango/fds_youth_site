import React from 'react'
import Navbar from './Navbar';
import Announcements from './Announcements';
import About from './About'

function Home(){
    return(
        <>
            <Navbar/>
            <About/>
            <Announcements/>
            
            

            <h4 className='socials_heading'>Follow Us</h4>
            <h4 className='socials_heading'>Socials</h4>
            <div></div>
            <div className='site_footer_container'>
                <p className='footer_text'>Place Holder Text</p>
            </div>
        </>
        
    )
}

export default Home;

