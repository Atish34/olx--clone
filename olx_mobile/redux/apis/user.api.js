import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export const userApi = createApi({
    reducerPath: "userApi",
    // baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000" }),
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.EXPO_PUBLIC_BACKEND_URL}/api/user`,
        credentials: "include"
    }),
    tagTypes: ["product"],
    endpoints: (builder) => {
        return {
            getMobileUserProduct: builder.query({
                query: (userId) => {
                    return {
                        url: `/getProduct-user`,
                        method: "GET"
                    }
                },
                //transformResponse: data => data.result
                //providesTags: ["product"]
            }),
            
            addMobileUserProduct: builder.mutation({
                query: productData => {
                    return {
                        url: "/addProduct-user",
                        method: "POST",
                        body: productData
                    }
                },
                invalidatesTags: ["product"]
            }),
            updateMobileUserProduct: builder.mutation({
                query: productData => {
                    return {
                        url: "/updateProduct-user/" + productData._id,
                        method: "PUT",
                        body: productData.fd
                    }
                },
                invalidatesTags: ["product"]
            }),
            deleteMobileUserProduct: builder.mutation({
                query: _id => {
                    return {
                        url: "/deleteProduct-user/" + _id,
                        method: "DELETE",
                        
                    }
                },
                invalidatesTags: ["product"]
            }),
            
            getMobileUserProductDetails: builder.query({
                query: (arg) => {
                    return {
                        url: `/get-user-product/${arg}`, //👈 from public.route.js
                        method: "GET"
                    }
                },
                transformResponse: data => data.result
            }),

            orderMobilePlace: builder.mutation({
                query: orderData => {
                    return {
                        url: "/place-order",
                        method: "POST",
                        body: orderData
                    }
                },
               
            }),
            
            getMobileUserOrder: builder.query({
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

export const { useAddMobileUserProductMutation,useUpdateMobileUserProductMutation,useDeleteMobileUserProductMutation,useGetMobileUserOrderQuery,useOrderMobilePlaceMutation,useGetMobileUserProductDetailsQuery,useGetMobileUserProductQuery } = userApi
