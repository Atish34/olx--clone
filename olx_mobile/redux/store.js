import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./apis/auth.api";
import  authSlice from "./slices/auth.slice";
import { publicApi } from "./apis/public.api";
import { userApi } from "./apis/user.api";


const reduxStore = configureStore({
    reducer: {
        [authApi.reducerPath]: authApi.reducer,
        [publicApi.reducerPath]: publicApi.reducer,
        [userApi.reducerPath]: userApi.reducer,
        auth:authSlice,
    },
    middleware:def => [...def(),authApi.middleware,publicApi.middleware,userApi.middleware]
})

export default reduxStore