import React from 'react'
import logo from '../assets/R-logo.png'

function Navbar() {
    return (
        <>
            <div className='navbar'>
                <div className='left-nav'>
                    <h1>Track-Back</h1>
                    <img src={logo} alt="Logo" className="logo" />
                </div>
                <div className='right-nav'>
                    <h1><a href=' http://localhost:3000/' style={{textDecoration:"none", color:"#fff"}}>Login</a></h1>
                    <h1><a href=' http://localhost:3000/register' style={{textDecoration:"none", color:"#fff"}}>Sign-up</a></h1>
                    <h1><a href=' http://localhost:3000/allPosts' style={{textDecoration:"none", color:"#fff"}}>All Posts</a></h1>
                    
                </div>
            </div> 
        </>
    )
}

export default Navbar
