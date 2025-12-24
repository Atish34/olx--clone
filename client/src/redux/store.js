import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./apis/authApi";
import authSlice from "./slices/authSlice";
import { adminApi } from "./apis/adminApi";
import { userApi } from "./apis/userApi";
import { publicApi } from "./apis/publicApi";


const reduxStore = configureStore({
    reducer: {
        [authApi.reducerPath]: authApi.reducer,
        [adminApi.reducerPath]: adminApi.reducer,
        [userApi.reducerPath]: userApi.reducer,
        [publicApi.reducerPath]: publicApi.reducer,
        auth: authSlice
    },
    middleware: def => [...def(), authApi.middleware,publicApi.middleware, adminApi.middleware, userApi.middleware]
})

export default reduxStore