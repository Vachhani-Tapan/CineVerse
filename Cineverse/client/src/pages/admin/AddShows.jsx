
import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets'
import AdminTitle from '../../components/admin/AdminTitle'
import { CheckIcon, DeleteIcon, StarIcon, XIcon } from 'lucide-react'
import { kConverted } from '../../lib/kConverted'

const AddShows = () => {

    const currency = import.meta.env.VITE_CURRENCY

    const [nowPlayingMovies, setNowPlayingMovies] = useState([])
    const [selectedMovie, setSelectedMovie] = useState(null)
    const [dateTimeSelection, setDateTimeSelection] = useState({})
    const [dateTimeInput, setDateTimeInput] = useState("")
    const [showPrice, setShowPrice] = useState(0)

    // Fetch Now Playing Movies
    const fetchNowPlayingMovies = async () => {
        setNowPlayingMovies(dummyShowsData)
    }

    useEffect(() => {
        fetchNowPlayingMovies()
    }, [])

    // Add Date and Time
    const handleDateTimeAdd = () => {

        if (!dateTimeInput) return

        const [date, time] = dateTimeInput.split("T")

        if (!date || !time) return

        setDateTimeSelection((prev) => {

            const times = prev[date] || []

            // Prevent duplicate time selection
            if (times.includes(time)) {
                return prev
            }

            return {
                ...prev,
                [date]: [...times, time]
            }
        })

        setDateTimeInput("")
    }

    // Remove Selected Time
    const handleRemoveTime = (date, time) => {

        setDateTimeSelection((prev) => {

            const filteredTimes = prev[date]?.filter(
                (t) => t !== time
            ) || []

            if (filteredTimes.length === 0) {
                const { [date]: _, ...rest } = prev
                return rest
            }

            return {
                ...prev,
                [date]: filteredTimes
            }
        })
    }

    return nowPlayingMovies.length > 0 ? (

        <>
            <AdminTitle text1="Add" text2="Shows" />

            {/* Now Playing Movies */}
            <p className="mt-10 text-lg font-medium">
                Now Playing Movies
            </p>

            <div className="overflow-x-auto pb-4">
                <div className="group flex flex-wrap gap-4 mt-4 w-max">

                    {nowPlayingMovies.map((movie) => (

                        <div
                            key={movie.id}
                            onClick={() => setSelectedMovie(movie.id)}
                            className={`relative max-w-40 cursor-pointer transition duration-300 hover:-translate-y-1 ${selectedMovie === movie.id
                                    ? 'opacity-100'
                                    : 'group-hover:opacity-40'
                                }`}
                        >

                            <div className="relative rounded-lg overflow-hidden">

                                <img
                                    src={movie.poster_path}
                                    alt={movie.title}
                                    className="w-full object-cover brightness-90"
                                />

                                <div className="text-sm flex items-center justify-between p-2 bg-black/70 w-full absolute bottom-0 left-0">

                                    <p className="flex items-center gap-1 text-gray-400">
                                        <StarIcon className="w-4 h-4 text-primary fill-primary" />
                                        {movie.vote_average.toFixed(1)}
                                    </p>

                                    <p className="text-gray-300">
                                        {kConverted(movie.vote_count)} Votes
                                    </p>

                                </div>
                            </div>

                            {/* Selected Movie Checkmark */}
                            {selectedMovie === movie.id && (
                                <div className="absolute top-2 right-2 bg-primary rounded-lg w-10 h-10 flex items-center justify-center shadow-lg">
                                    <CheckIcon
                                        className="w-6 h-6 text-white"
                                        strokeWidth={2.5}
                                    />
                                </div>
                            )}

                            <p className="font-medium truncate">
                                {movie.title}
                            </p>

                            <p className="text-gray-400 text-sm">
                                {movie.release_date}
                            </p>

                        </div>
                    ))}

                </div>
            </div>

            {/* Show Price */}
            <div className="mt-8">

                <label className="block text-sm font-medium mb-2">
                    Show Price
                </label>

                <div className="inline-flex items-center gap-2 border border-gray-600 px-3 py-2 rounded-md">

                    <p className="text-gray-400 text-sm">
                        {currency}
                    </p>

                    <input
                        min={0}
                        type="number"
                        value={showPrice}
                        onChange={(e) => setShowPrice(Number(e.target.value))}
                        placeholder="Enter show price"
                        className="outline-none bg-transparent w-32"
                    />

                </div>
            </div>

            {/* Date & Time Selection */}
            <div className="mt-6">

                <label className="block text-sm font-medium mb-2">
                    Select Date and Time
                </label>

                <div className="inline-flex flex-wrap gap-3 border border-gray-600 p-1 pl-3 rounded-lg">

                    <input
                        type="datetime-local"
                        value={dateTimeInput}
                        onChange={(e) => setDateTimeInput(e.target.value)}
                        className="outline-none rounded-md"
                    />

                    <button
                        type="button"
                        onClick={handleDateTimeAdd}
                        className="bg-primary/80 text-white px-3 py-2 text-sm rounded-lg hover:bg-primary cursor-pointer"
                    >
                        Add Time
                    </button>

                </div>
            </div>

            {/* Selected Dates and Times */}
            {Object.keys(dateTimeSelection).length > 0 && (

                <div className="mt-6">

                    <p className="text-sm font-medium mb-3">
                        Selected Date and Times
                    </p>

                    <div className="space-y-3">

                        {Object.entries(dateTimeSelection).map(([date, times]) => (

                            <div key={date}>

                                <p className="text-gray-400 text-sm mb-2">
                                    {date}
                                </p>

                                <div className="flex flex-wrap gap-2">

                                    {times.map((time) => (

                                        <div
                                            key={time}
                                            className="flex items-center gap-2 px-3 py-2 rounded-md bg-primary/20 border border-primary/40 text-sm"
                                        >

                                            <span>{time}</span>

                                            <button
                                                type="button"
                                                onClick={() => handleRemoveTime(date, time)}
                                                className="text-red-400 hover:text-red-500"
                                            >
                                                <XIcon className="w-4 h-4" />
                                            </button>

                                        </div>

                                    ))}

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            )}


            {/* Display Selected Times */}
            {Object.keys(dateTimeSelection).length > 0 && (
                <div className="mt-6">

                    <h2 className="mb-2">Selected Date-Time</h2>

                    <ul className="space-y-3">

                        {Object.entries(dateTimeSelection).map(([date, times]) => (
                            <li key={date}>

                                <div className="font-medium">
                                    {date}
                                </div>

                                <div className="flex flex-wrap gap-2 mt-1 text-sm">

                                    {times.map((time) => (
                                        <div
                                            key={time}
                                            className="border border-primary px-2 py-1 flex items-center rounded"
                                        >
                                            <span>{time}</span>

                                            <DeleteIcon
                                                onClick={() => handleRemoveTime(date, time)}
                                                width={15}
                                                className="ml-2 text-red-500 hover:text-red-700 cursor-pointer"
                                            />

                                        </div>
                                    ))}

                                </div>

                            </li>
                        ))}

                    </ul>
                </div>
            )}

            <button className='bg-primary text-white px-8 py-2 mt-6 rounded hover:bg-primary/90 transition-all cursor-pointer'>
                Add Shows
            </button>

        </>

    ) : (

        <div className="flex flex-col items-center justify-center h-full w-full">
            <p className="text-2xl font-semibold text-gray-700">
                Loading...
            </p>
        </div>



    )
}

export default AddShows
