import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const authApi = createApi({
    reducerPath: "authApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000" }),
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/auth`,
        credentials: "include"
    }),
    // tagTypes: ["tagName"],
    endpoints: (builder) => {
        return {

            // User
            userRegister: builder.mutation({
                query: userData => {
                    return {
                        url: "/register-user",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("olx-user", JSON.stringify(data.result))
                    return data.result
                }
            }),
            userLogin: builder.mutation({
                query: userData => {
                    return {
                        url: "/login-user",
                        method: "POST",
                        body: userData
                    }
                },
                // invalidatesTags: ["tagName"]
            }),

            userVerifyOtp: builder.mutation({
                query: userData => {
                    return {
                        url: "/verify-user",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("olx-user", JSON.stringify(data.result))
                    return data.result
                }
            }),

            userLogout: builder.mutation({
                query: userData => {
                    return {
                        url: "/logout-user",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("olx-user")
                    return data
                }
            }),


            // admin

            adminSignin: builder.mutation({
                query: userData => {
                    return {
                        url: "/login-admin",
                        method: "POST",
                        body: userData
                    }
                },

            }),
            adminVerifyOtp: builder.mutation({
                query: userData => {
                    return {
                        url: "/verify-admin",
                        method: "POST",
                        body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.setItem("olx-admin", JSON.stringify(data.result))
                    return data.result
                }
            }),
            adminSignout: builder.mutation({
                query: userData => {
                    return {
                        url: "/logout-admin",
                        method: "POST",
                        // body: userData
                    }
                },
                transformResponse: data => {
                    localStorage.removeItem("olx-admin")
                    return data
                }

            }),

        }
    }
})

export const { useAdminSigninMutation, useAdminVerifyOtpMutation, useAdminSignoutMutation,
    useUserRegisterMutation, useUserLoginMutation, useUserLogoutMutation, useUserVerifyOtpMutation
} = authApi
