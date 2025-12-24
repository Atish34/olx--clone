import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../apis/authApi";

const authSlice = createSlice({
    name: "authSlice",
    initialState: {
        admin: JSON.parse(localStorage.getItem("olx-admin")),
        user: JSON.parse(localStorage.getItem("olx-user"))
    },
    reducers: {
        invalidate: (state, { payload }) => {
            payload.forEach(item => {
                state[item] = false
            })
        }
    },
    extraReducers: builder => builder
        .addMatcher(authApi.endpoints.adminVerifyOtp.matchFulfilled, (state, { payload }) => {
            state.admin = payload
        })

        .addMatcher(authApi.endpoints.adminSignout.matchFulfilled, (state, { payload }) => {
            state.admin = null
        })

        .addMatcher(authApi.endpoints.userLogin.matchFulfilled, (state, { payload }) => {
            state.user = payload
        })

        .addMatcher(authApi.endpoints.userLogout.matchFulfilled, (state, { payload }) => {
            state.user = null
        })



})

export const { invalidate } = authSlice.actions
export default authSlice.reducer