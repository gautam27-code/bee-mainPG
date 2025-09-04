import React, { useEffect, useState } from 'react'
import video1 from '../assets/1_video.mp4'
import video2 from '../assets/2_video.mp4'

function Hero() {

    const [isVideo1, setIsVideo1] = useState(true);

    useEffect(() => {
        console.log("Video1 state changed: ", isVideo1);
    }, [isVideo1]);

return (
    <>
        <div className='hero-container'>
            
            {isVideo1 ? (
               <video key="video1" autoPlay muted onEnded={() => setIsVideo1(false)} className='hero-video'>
                    <source src={video1} type="video/mp4"/>
                </video>
                ) : (
                <video key="video2" autoPlay loop muted className='hero-video'>
                    <source src={video2} type="video/mp4"/>
                </video> )
            }

            <div className='hero-text'>
                <h1>Lost Something ?</h1>
                <h1>Found Something ?</h1>
                <h1>Lets Connect !!</h1>
            </div>
            <div className='hero-text2'>
                <h4>Whether it's a misplaced notebook, a forgotten gadget, or a lost personal item, our platform helps connect the finders and the owners</h4>
            </div>
        </div> +
    </>
)
}

export default Hero
