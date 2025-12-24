import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const UserProtected = ({ compo }) => {
    const { user } = useSelector(state => state.auth)
    return user ? compo : <Navigate to="/login-user" />
}

export default UserProtected