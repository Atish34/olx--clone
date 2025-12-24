import React from 'react'
import { Link } from 'react-router-dom'

const PublicNavbar = () => {
    return <>
        <nav className="navbar navbar-expand-lg bg-secondary navbar-dark">
            <div className="container">
                <Link to="/" className="navbar-brand">OLX</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/login-user" className="nav-link">User</Link>
                        <Link to="/login-admin" className="nav-link">Admin Login</Link>
                        <Link to="/register-user" className="nav-link">User Register</Link>
                    </div>
                </div>
            </div>
        </nav>
    </>
}

export default PublicNavbar