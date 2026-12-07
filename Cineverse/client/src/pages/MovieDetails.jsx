import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets'
import BlurCircle from '../components/BlurCircle'
import { Heart, PlayCircle, PlayCircleIcon, StarIcon } from 'lucide-react'
import timeFormat from '../lib/TimeFormat'
import DateSelect from '../components/DateSelect'

const MovieDetails = () => {

    const { id } = useParams()
    const [show, setShow] = useState(undefined)

    const navigate = useNavigate();

    const getShow = () => {

        console.log("URL ID:", id)

        const movie = dummyShowsData.find(
            (movie) => String(movie._id) === String(id)
        )

        console.log("Matched Movie:", movie)

        if (movie) {
            setShow({
                movie: movie,
                dateTime: dummyDateTimeData
            })
        } else {
            setShow(null)
        }
    }

    useEffect(() => {
        getShow()
    }, [id])

    // Loading state
    if (show === undefined) {
        return <p className="text-center mt-20">Loading...</p>
    }

    // Movie not found
    if (show === null) {
        return <p className="text-center mt-20">Movie not found!</p>
    }

    return (
        <div className='px-6 md:px-16 lg:px-40 pt-30 md:pt-50'>

            <div className='flex flex-col md:flex-row gap-8 max-w-6xl mx-auto'>

                <img
                    src={show.movie.poster_path}
                    alt={show.movie.title}
                    className='max-md:mx-auto rounded-xl h-104 max-w-70 object-cover'
                />

                <div className='relative flex flex-col gap-3'>

                    <BlurCircle top='-100px' left='-100px' />

                    <p className='text-primary'>ENGLISH</p>

                    <h1 className='text-4xl font-semibold max-w-96 text-balance'>
                        {show.movie.title}
                    </h1>

                    <div className='flex items-center gap-2 text-gray-300'>
                        <StarIcon className='w-5 h-5 text-primary fill-primary' />
                        {show.movie.vote_average.toFixed(1)} User Rating
                    </div>

                    <p className='text-gray-400 mt-2 text-sm leading-tight max-w-xl'>
                        {show.movie.overview}
                    </p>

                    <p>
                        {timeFormat(show.movie.runtime)} •
                        {show.movie.genres.map(genre => genre.name).join(', ')} •
                        {show.movie.release_date.split("-")[0]}
                    </p>

                    <div className='flex items-center flex-wrap gap-4 mt-4'>
                        <button className='flex items-center gap-2 px-7 py-3 text-sm bg-gray-800 hover:bg-gray-900 transition rounded-l-md font-medium cursor-pointer active:scale-95'>
                            <PlayCircleIcon className='w-5 h-5' />
                            Watch Trailer
                        </button>
                        <a href="#dateSelect" className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md cursor-pointer active:scale-95'>Buy Tickets</a>

                        <button className='bg-gray-700 p-2.5 rounded-full transition cursor-pointer active:scale-95'>
                            <Heart className={'w-5 h-5'} />
                        </button>
                    </div>

                </div>

            </div>

            <p className='text-xl font-semibold mt-15'>Your Favorite Cast</p>
            <div className='overflow-x-auto no-scrollbar mt-8 pb-4'>
                <div className='flex gap-4'>
                    {show.movie.casts.slice(0,12).map((castMember, index) => (
                        <div key={index} className='flex flex-col items-center gap-2 min-w-[100px]'>
                            <img src={castMember.profile_path} alt={castMember.name} className='w-24 h-24 rounded-full object-cover' />
                            <p className='text-sm text-gray-300 text-center'>{castMember.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            <DateSelect dateTime={show.dateTime} id={show.movie._id} />

            <p className='text-lg font-medium mt-20 mb-8'>You May Also Like</p>
            <div className='flex flex-wrap max-sm:justify-center gap-8'>
                {dummyShowsData.slice(0, 4).map((movie) => (
                    <div key={movie._id} className='flex items-center gap-4 mb-4'>
                        <img src={movie.poster_path} alt={movie.title} className='w-20 h-28 rounded-lg object-cover' />
                        <p className='text-sm text-gray-300'>{movie.title}</p>
                    </div>
                ))}
                <div className='flex justify-center mt-20'>
                    <button onClick={() => { navigate('/movies'); window.scrollTo(0, 0); }} className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer'>Show More</button>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails