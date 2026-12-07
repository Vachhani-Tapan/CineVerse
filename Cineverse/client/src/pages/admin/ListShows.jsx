import React from 'react'
import { useState, useEffect } from 'react';
import { dummyShowsData } from '../../assets/assets';
import AdminTitle from '../../components/admin/AdminTitle';
import { dateFormat } from '../../lib/dateFormat';

const ListShows = () => {

  const currency = import.meta.env.VITE_CURRENCY;

  const [shows, setShows] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  const getAllShows = async () => {
    try {
      setShows([{
        movie: dummyShowsData[0],
        showsDateTime: "2024-06-15T10:00:00Z",
        showPrice: 59.00,
        occupiedSeats: {
          A1: "user_1",
          A2: "user_1",
          A3: "user_1",
        },
      }]);
      setLoading(false)
    }
    catch (error) {
      console.log(error)
    }
  }
  React.useEffect(() => {
    getAllShows()
  }, [])

  return !loading ? (
    <>
      <AdminTitle text1="List" text2="Shows" />
      <div className='max-w-4xl mt-6 overflow-x-auto'>
        <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>
          <thead>
            <tr className='bg-primary/20 text-left text-white'>
              <th className='p-2 font-medium'>Movie Name</th>
              <th className='p-2 font-medium'>Show Date & Time</th>
              <th className='p-2 font-medium'>Occupied Seats</th>
              <th className='p-2 font-medium'>Earning</th>
            </tr>
          </thead>


          <tbody className="text-sm font-light">

            {shows.map((show, index) => (
              <tr
                key={index}
                className="border-b border-primary/10 bg-primary/5 even:bg-primary/10"
              >

                <td className="p-2 min-w-45 pl-5">
                  {show.movie.title}
                </td>

                <td className="p-2">
                  {dateFormat(show.showDateTime)}
                </td>

                <td className="p-2">
                  {Object.keys(show.occupiedSeats).length}
                </td>

                <td className="p-2">
                  {currency} {Object.keys(show.occupiedSeats).length * show.showPrice}
                </td>

              </tr>
            ))}

          </tbody>

        </table>
      </div>
    </>
  ) : (
    <div className="flex flex-col items-center justify-center h-full w-full">
      <p className="text-2xl font-semibold text-gray-700">
        Loading...
      </p>
    </div>
  )
}

export default ListShows