import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const publicApi = createApi({
    reducerPath: "publicApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/public`,
        credentials: "include"
    }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {
            getPubliceProducts: builder.query({
                query: (arg) => {
                    return {
                        url: "/products",  //from public routes
                        method: "GET"
                    }
                },
            }),
            getPubliceProductsDetails: builder.query({
                query: (arg) => {
                    return {
                        url: `/product-details/${arg}`,  //from public routes
                        method: "GET"
                    }
                },
                transformResponse: data => data.result,
                providesTags: ["product"]
            }),


        }
    }
})

export const { useGetPubliceProductsDetailsQuery,useGetPubliceProductsQuery } = publicApi
