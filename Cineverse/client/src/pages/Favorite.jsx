import React from 'react'
import { dummyShowsData } from '../assets/assets'
import BlurCircle from '../components/BlurCircle'
import MovieCard from '../components/MovieCard'

const Favorite = () => {
    return dummyShowsData.length > 0 ? (

        <div className='relative my-30 mb-20 px-6 md:px-16 lg:px-40 xl:px-44
overflow-hidden min-h-[80vh]'>

            <BlurCircle top='150px' left='0px'/>
            <BlurCircle bottom='50px' right='50px'/>
            <h1 className='text-lg font-medium my-4'>Your Favorite Movies</h1>
            <div className='flex flex-wrap max-sm: justify-center gap-8'>
                {dummyShowsData.map((movie) => (
                    <MovieCard movie={movie} key={movie._id} />
                ))}
            </div>

        </div>
    ) : (
        <div className='flex items-center justify-center min-h-[80vh]'>
            <p className='text-gray-400 text-lg'>No movies available at the moment.</p>
        </div>
    )
}

export default Favorite
