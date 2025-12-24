import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useUserLogoutMutation } from '../../redux/apis/authApi'

const UserNavbar = () => {
    const [signOut, { isSuccess }] = useUserLogoutMutation()
    const navigate = useNavigate()
    useEffect(() => {
        if (isSuccess) {
            toast.success("logout suceess")
            navigate("/login-user")
        }
    }, [isSuccess])
    return <>
        <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
            <div className="container">
                <Link to="/user-dashboard" className="navbar-brand" >User</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
                    <div className="navbar-nav">
                        <Link to="/user-dashboard" className="nav-link active" >dashboard</Link>
                        <Link to="/history" className="nav-link active" >History</Link>
                        <Link to="/user-Userproduct" className="nav-link active" >Add Products</Link>
                    </div>
                </div>

                <div className="dropdown">
                    <button className="btn btn-light dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" >
                        welcome User
                    </button>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item">Profile</a></li>
                        <li><a className="dropdown-item">Account</a></li>
                        <li><button onClick={signOut} className="dropdown-item text-danger">Logout</button></li>
                    </ul>
                </div>
            </div>
        </nav>
    </>
}

export default UserNavbar