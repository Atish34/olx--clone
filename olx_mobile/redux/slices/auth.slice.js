import { createSlice } from "@reduxjs/toolkit";
import { authApi } from "../apis/auth.api";

const authSlice = createSlice({
    name: "authSlice",
    initialState: {},
    reducers: {
        setLocalData:(state,{payload}) => {
            state.user = payload
        }
    },
    extraReducers: builder => builder
        .addMatcher(authApi.endpoints.userMobileVerifyOtp.matchFulfilled, (state, { payload }) => {
            state.user = payload
        })

        .addMatcher(authApi.endpoints.userMobileLogout.matchFulfilled, (state, { payload }) => {
            state.user = null
        })



})

export const { setLocalData } = authSlice.actions
export default authSlice.reducer