import React from 'react'
import { assets } from '../assets/assets'
import { ClockIcon, CalendarIcon, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {

    console.log("hero section called")

    const navigate = useNavigate();

    return (
        <div className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 
        bg-cover bg-center h-[calc(100vh-80px)] bg-[url("https://4kwallpapers.com/images/walls/thumbs_3t/17892.jpg")]'>
            <img src={assets.marvelLogo} alt="" className='max-h-11 lg:h-11 mt-20' />

            <h1 className='text-5xl md:text-[70px] md:leading-18 font-semibold max-w-110'>
                Avengers: <br /> Doomsday</h1>

            <div className='flex items-center gap-4 text-gray-300'>
                <span>Action | Adventure | Sci-Fi</span>
                <div className='flex items-center gap-1'>
                    <CalendarIcon className='w-4.5 h-4.5' /> 2026
                </div>

                <div className='flex items-center gap-1'>
                    <ClockIcon className='w-4.5 h-4.5' /> 2h 17m
                </div>
            </div>

            <p className='max-w-md text-gray-300'>In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London and try to stop a conspiracy.</p>
            <button onClick={() => navigate('/')} className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'> Explore Movies
                <ArrowRight className="w-5 h-5" />
            </button>

        </div >
    )
}

export default HeroSection
