import React from 'react'

export const Navbar = () => {
    return (
        <>
            <nav className='fixed flex top-0 left-0 w-full  h-20 items-center px-16 z-20 bg-gradient-to-b from-black to-transparent' >
                <div className="logo w-1/3 h-1/2 flex items-center ml-20"><img src="/netflix.png" alt="Netflix" className="h-13 object-contain" /></div>
                <div className="elements w-full h-full flex items-center justify-end mr-25">
                    <ul className='flex  gap-6 items-center'>
                        <li ><a href="#" className='bg-black/60 text-white px-4 py-1 rounded border transition flex items-center justify-center'>Language</a></li>
                        <li><a href="#" className='bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 transition flex items-center justify-center'>Sign In</a></li>
                    </ul>
                </div>
            </nav>
        </>
    )
}
