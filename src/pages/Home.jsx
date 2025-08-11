import React from 'react'

export const Home = () => {
    return (
        <section className='relative h-screen text-white  bg-black/60'>
            <img src="/background.jpg" alt="homescreen " className='absolute w-full h-full object-cover inset-0' />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 text-center px-4 pt-[35vh]">
                <h1 className="text-6xl font-bold w-1/2 ml-[25vw]">Unlimited movies, TV shows and more</h1>
                <p className="pt-3 text-xl text-gray-200 leading-relaxed font-bold">Starts at ₹149. Cancel at any time.</p>
                <p className="text-lg text-gray-200 leading-relaxed pt-5">Ready to watch? Enter your email to create or restart your membership.</p>
                <div className=' flex sm:flex-row flex-col justify-center gap-2 items-center max-w-2xl mx-auto px-4 p-3'>
                    <input type="email"
                        placeholder=' Email Addres'
                        className='w-full rounded-md sm:w-2/3 border py-4 px-6 border-gray-500 bg-black/70 text-white placeholder-gray-400 focus:outline-none focus:ring-2' />
                    <button className="bg-red-600 hover:bg-red-700 text-2xl text-white font-semibold py-3 px-6 rounded-md transition">
                        Get Started &gt;
                    </button>
                </div>
            </div>

        </section>
    )
}
