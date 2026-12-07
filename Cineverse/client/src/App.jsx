import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/home'
import Movies from './pages/Movies'
import Favorite from './pages/Favorite'
import SeatLayout from './pages/SeatLayout'
import MyBooking from './pages/MyBooking'
import MovieDetails from './pages/MovieDetails'
import { Toaster } from 'react-hot-toast'
import AdminLayout from './pages/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import ListShows from './pages/admin/ListShows'
import AddShows from './pages/admin/AddShows'
import ListBooking from './pages/admin/ListBooking'

const App = () => {

  const isAdminLoggedIn = useLocation().pathname.startsWith('/admin');

  return (
    <>
      <Toaster />
      {!isAdminLoggedIn && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/movies/:id' element={<MovieDetails />} />
        <Route path='/movies/:id/:date' element={<SeatLayout />} />
        <Route path='/favorite' element={<Favorite />} />
        <Route path='/my-bookings' element={<MyBooking />} />
        <Route path='/admin/*' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='list-shows' element={<ListShows />} />
          <Route path='add-shows' element={<AddShows />} />
          <Route path='list-bookings' element={<ListBooking />} />
        </Route>

      </Routes>
      {!isAdminLoggedIn && <Footer />}
    </>
  )
}

export default App
