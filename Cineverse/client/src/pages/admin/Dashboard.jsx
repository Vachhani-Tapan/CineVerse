
import {
    ChartLineIcon,
    CircleDollarSignIcon,
    PlayCircleIcon,
    StarIcon,
    UsersIcon
} from 'lucide-react'

import { useEffect, useState } from 'react'

import { dummyDashboardData } from '../../assets/assets'
import AdminTitle from '../../components/admin/AdminTitle'
import BlurCircle from '../../components/BlurCircle'
import { dateFormat } from '../../lib/dateFormat'

const Dashboard = () => {

    const currency = import.meta.env.VITE_CURRENCY

    const [dashboardData, setDashboardData] = useState({
        totalRevenue: 0,
        totalBookings: 0,
        totalUsers: 0,
        totalMovies: 0,
        activeShows: [],
    })

    const [loading, setLoading] = useState(true)

    const dashboardCards = [
        {
            title: "Total Bookings",
            value: dashboardData.totalBookings || 0,
            icon: ChartLineIcon
        },
        {
            title: "Total Revenue",
            value: `${currency || ''}${dashboardData.totalRevenue || 0}`,
            icon: CircleDollarSignIcon
        },
        {
            title: "Active Shows",
            value: dashboardData.totalMovies || 0,
            icon: PlayCircleIcon
        },
        {
            title: "Total Users",
            value: dashboardData.totalUsers || 0,
            icon: UsersIcon
        },
    ]

    const fetchDashboardData = async () => {
        setDashboardData(dummyDashboardData)
        setLoading(false)
    }

    useEffect(() => {
        fetchDashboardData()
    }, [])

    return !loading ? (
        <div className="w-full">

            <AdminTitle text1="Admin" text2="Dashboard" />

            {/* Dashboard Summary Cards */}
            <div className="relative mt-6">

                <BlurCircle top="-100px" left="0" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">

                    {dashboardCards.map((card, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between px-5 py-5 bg-primary/10 border border-primary/20 rounded-lg w-full"
                        >

                            <div>
                                <h1 className="text-sm">
                                    {card.title}
                                </h1>

                                <p className="text-2xl font-semibold mt-2">
                                    {card.value}
                                </p>
                            </div>

                            <card.icon className="w-7 h-7" />

                        </div>
                    ))}

                </div>

            </div>

            {/* Active Shows */}
            <div className="relative mt-12">

                <p className="text-lg font-medium mb-5">
                    Active Shows
                </p>

                <BlurCircle top="100px" left="-10px" />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full">

                    {dashboardData.activeShows?.map((show) => (
                        <div
                            key={show._id}
                            className="w-full rounded-lg overflow-hidden pb-3 bg-primary/10 border border-primary/20 hover:-translate-y-1 transition duration-300"
                        >

                            <img
                                src={show.movie.poster_path}
                                alt={show.movie.title}
                                className="h-64 w-full object-cover"
                            />

                            <p className="font-medium p-3 truncate">
                                {show.movie.title}
                            </p>

                            <div className="flex items-center justify-between px-3">

                                <p className="text-lg font-medium">
                                    {currency} {show.showPrice}
                                </p>

                                <p className="flex items-center gap-1 text-sm text-gray-400">

                                    <StarIcon className="w-4 h-4 text-primary fill-primary" />

                                    {show.movie.vote_average.toFixed(1)}

                                </p>

                            </div>

                            <p className="px-3 pt-3 text-sm text-gray-500">
                                {dateFormat(show.showDateTime)}
                            </p>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    ) : (
        <div className="flex flex-col items-center justify-center h-full w-full">
            <p className="text-2xl font-semibold text-gray-700">
                Loading...
            </p>
        </div>
    )
}

export default Dashboard
