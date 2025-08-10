import React from 'react'

export const Home = () => {
    return (
        <section className='relative h-screen text-white  bg-black/60'>
            <img src="/background.jpg" alt="homescreen " className='absolute w-full h-full object-cover inset-0' />
            <div className="absolute inset-0 bg-black/50"></div>

        </section>
    )
}
