
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from 'lucide-react'
import { useClerk, UserButton, useUser } from '@clerk/react'

const Navbar = () => {

    const [ifOpen, setIfOpen] = useState(false);
    const { user } = useUser();

    const navigate = useNavigate();

    const { openSignIn } = useClerk();

    const handleNavigation = () => {
        scrollTo(0, 0)
        setIfOpen(false)
    }

    return (
        <div className='fixed top-0 left-0 z-50 w-full flex items-center justify-between px-6 md:px-16 lg:px-36 py-5'>

            <Link to='/' className="block text-3xl font-bold tracking-wide">
                CINE<span className="text-primary">VERSE</span>
            </Link>

            {/* Navigation Menu */}
            <div className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center max-md:justify-center gap-8 md:px-8 md:py-3 max-md:h-screen md:rounded-full backdrop-blur bg-black/70 md:bg-white/10 border border-gray-300/20 overflow-hidden transition-[width] duration-300 ${ifOpen ? 'max-md:w-full' : 'max-md:w-0'}`}>

                <XIcon
                    className='md:hidden absolute top-6 right-6 w-6 h-6 cursor-pointer'
                    onClick={() => setIfOpen(false)}
                />

                <Link onClick={handleNavigation} to='/'>
                    Home
                </Link>

                <Link onClick={handleNavigation} to='/movies'>
                    Movies
                </Link>

                <Link onClick={handleNavigation} to='/theaters'>
                    Theaters
                </Link>

                <Link onClick={handleNavigation} to='/releases'>
                    Releases
                </Link>

                <Link onClick={handleNavigation} to='/favorites'>
                    Favorites
                </Link>

            </div>

            {/* Search and Login */}
            <div className='flex items-center gap-8'>
                <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer' />
                {
                    !user ? (
                        <button onClick={openSignIn} className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
                            Login
                        </button>
                    ) : (
                        <UserButton>
                            <UserButton.MenuItems>
                                <UserButton.Action label='My Bookings' labelIcon={<TicketPlus width={15} />} onClick={() => navigate('/my-booking')}></UserButton.Action>
                            </UserButton.MenuItems>
                        </UserButton>
                    )
                }
            </div>

            {/* Mobile Menu Icon */}
            <MenuIcon
                onClick={() => setIfOpen(prev => !prev)}
                className='max-md:ml-4 md:hidden w-8 h-8 cursor-pointer'
            />

        </div>
    )
}

export default Navbar
