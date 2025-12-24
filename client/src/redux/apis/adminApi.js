import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const adminApi = createApi({
    reducerPath: "adminApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000" }),
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/admin`,
        credentials: "include"
    }),
    // tagTypes: ["tagName"],
    endpoints: (builder) => {
        return {
            getUsers: builder.query({
                query: () => {
                    return {
                        url: "/allUsers-admin",
                        method: "GET"
                    }
                },
                transformResponse: data => data.result,
                // providesTags: ["tagName"]
            }),
            getAdminproducts: builder.query({
                query: () => {
                    return {
                        url: "/getProduct-admin",
                        method: "GET"
                    }
                },
                // providesTags: ["tagName"]
            }),


            adminUserBlockUnBlock: builder.mutation({
                query: userData => {
                    return {
                        url: "/update-customer-active/" + userData._id,
                        method: "PUT",
                        body: userData     //isactive bhejna iss userdata k ander
                    }
                },
                invalidatesTags: ['user']
            }),

            adminGetOrder: builder.query({
                query: () => {
                    return {
                        url: "/get-admin-order",
                        method: "GET"
                    }
                },
                transformResponse: data => data.result
                // providesTags: ["tagName"]
            }),


        }
    }
})

export const { useGetUsersQuery, useLazyGetUsersQuery, useGetAdminproductsQuery, useLazyGetAdminproductsQuery,useAdminUserBlockUnBlockMutation,useAdminGetOrderQuery } = adminApi
