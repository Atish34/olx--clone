import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const publicApi = createApi({
    reducerPath: "publicApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.EXPO_PUBLIC_BACKEND_URL}/api/public`,
        credentials: "include"
    }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {
            getMobilePubliceProducts: builder.query({
                query: (arg) => {
                    return {
                        url: "/products",  //from public routes
                        method: "GET"
                    }
                },
                
            }),


        }
    }
})

export const { useLazyGetMobilePubliceProductsQuery } = publicApi
