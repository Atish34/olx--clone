import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const userApi = createApi({
    reducerPath: "userApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000" }),
    baseQuery: fetchBaseQuery({
        baseUrl: `${import.meta.env.VITE_BACKEND_URL}/api/user`,
        credentials: "include"
    }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {
            getUserProduct: builder.query({
                query: (userId) => {
                    return {
                        url: `/getProduct-user`,
                        method: "GET"
                    }
                },
                providesTags: ["product"]
            }),
            
            addUserProduct: builder.mutation({
                query: productData => {
                    return {
                        url: "/addProduct-user",
                        method: "POST",
                        body: productData
                    }
                },
                invalidatesTags: ["product"]
            }),
            updateUserProduct: builder.mutation({
                query: productData => {
                    return {
                        url: "/updateProduct-user/" + productData._id,
                        method: "PUT",
                        body: productData.fd
                    }
                },
                invalidatesTags: ["product"]
            }),
            deleteUserProduct: builder.mutation({
                query: _id => {
                    return {
                        url: "/deleteProduct-user/" + _id,
                        method: "DELETE",
                        
                    }
                },
                invalidatesTags: ["product"]
            }),
            
            getUserProductDetails: builder.query({
                query: (arg) => {
                    return {
                        url: `/get-user-product/${arg}`, //👈 from public.route.js
                        method: "GET"
                    }
                },
                transformResponse: data => data.result
            }),

            orderPlace: builder.mutation({
                query: orderData => {
                    return {
                        url: "/place-order",
                        method: "POST",
                        body: orderData
                    }
                },
                invalidatesTags: ["order"]
            }),
            
            getUserOrder: builder.query({
                query: () => {
                    return {
                        url: `/get-user-order`,
                        method: "GET"
                    }
                },
                transformResponse: data => data.result
                //providesTags: ["order"]
            }),



        }
    }
})

export const { useAddUserProductMutation, useDeleteUserProductMutation, useUpdateUserProductMutation, useGetUserProductQuery,useGetUserProductDetailsQuery,useOrderPlaceMutation,useGetUserOrderQuery } = userApi
