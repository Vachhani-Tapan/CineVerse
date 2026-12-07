
import React, { useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { dummyDateTimeData } from '../assets/assets';

const DateSelect = ({ dateTime = {}, id }) => {

    const [selected, setSelected] = useState(null);

    const navigate = useNavigate();

    console.log("DateTime Data:", dateTime);
    console.log("Available Dates:", Object.keys(dateTime));

    const onBookHandler = () => {
        if (!selected) {
            return toast.error('Please select a date first')
        }

        navigate(`/movies/${id}/${selected}`)
        scrollTo(0, 0)
    }

    return (
        <div id='dateSelect' className='pt-30'>

            <div className='flex flex-col md:flex-row items-center justify-between gap-10 relative p-8 bg-primary/10 border border-primary/20 rounded-lg'>

                <BlurCircle top='-100px' left='-100px' />
                <BlurCircle top='100px' right='-100px' />

                <div>
                    <p>Select Date</p>

                    <div className='flex items-center gap-6 text-sm mt-5'>

                        <ChevronLeftIcon width={28} />

                        <span className='grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-4'>

                            {Object.keys(dateTime).map((date) => (
                                <button
                                    onClick={() => setSelected(date)}
                                    key={date}
                                    className={`flex flex-col items-center px-4 py-2 bg-primary/20 hover:bg-primary/30 transition rounded-md ${selected === date ? 'bg-primary text-white' : 'border border-primary'}`}
                                >
                                    <span>{new Date(date).getDate()}</span>

                                    <span>
                                        {new Date(date).toLocaleDateString('en-US', {
                                            weekday: 'short',
                                            month: 'short',
                                            day: 'numeric'
                                        })}
                                    </span>
                                </button>
                            ))}

                        </span>

                        <ChevronRightIcon width={28} />

                    </div>
                </div>

                <button
                    onClick={onBookHandler}
                    className='bg-primary text-white px-8 py-2 rounded hover:bg-primary/90 transition-all cursor-pointer'
                >
                    Book Now
                </button>

            </div>
        </div>
    )
}

export default DateSelect
