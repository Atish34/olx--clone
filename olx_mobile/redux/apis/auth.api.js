import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const authApi = createApi({
    reducerPath: "authApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000" }),
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.EXPO_PUBLIC_BACKEND_URL}/api/auth`,
        credentials: "include"
    }),
    // tagTypes: ["tagName"],
    endpoints: (builder) => {
        return {
            userMobileRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/register-user",
                        method: "POST",
                        body: userData
                    }
                },
                
            }),
            userMobileLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/login-user",
                        method: "POST",
                        body: userData
                    }
                },
                // invalidatesTags: ["tagName"]
            }),

            userMobileVerifyOtp: builder.mutation({
                query: userData => {
                    return {
                        url: "/verify-user",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => data.result
            }),

            userMobileLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/logout-user",
                        method: "POST",
                        body: userData
                    }
                },
               
            }),

        }
    }
})

export const { useUserMobileLoginMutation,useUserMobileLogoutMutation,useUserMobileRegisterMutation,useUserMobileVerifyOtpMutation} = authApi
