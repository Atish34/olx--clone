import React from 'react'
import PublicNavbar from './publicNavbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'

const PublicLayout = () => {
    return <>
        <PublicNavbar />
        <Outlet />
        <Footer />
    </>
}

export default PublicLayout