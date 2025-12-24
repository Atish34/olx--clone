import { lazy, Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ErrorFeedback from "./components/share/ErrorFeedback"
import LoadingFeedback from "./components/share/LoadingFeedback"
import { ToastContainer } from "react-toastify"
import "react-toastify/ReactToastify.css"
import AdminProtected from "./components/admin/AdminProtected"
import UserProtected from "./components/user/UserProtected"

// import { io } from "socket.io-client"
// export const socket = io("https://zomato-lite.onrender.com/api")




const PublicLayout = lazy(() => import("./components/public/PublicLayout"))
const UserLayout = lazy(() => import("./components/user/UserLayout"))
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"))

const AdminLogin = lazy(() => import("./pages/public/AdminLogin"))
const UserLogin = lazy(() => import("./pages/public/UserLogin"))
const UserRegistration = lazy(() => import("./pages/public/UserRegistration"))
const Home = lazy(() => import("./pages/public/Home"))
const Details = lazy(() => import("./pages/public/Details"))

// admin
const Dashboard = lazy(() => import("./pages/admin/Dashboard"))
const Products = lazy(() => import("./pages/admin/Products"))
const AllUsers = lazy(() => import("./pages/admin/AllUsers"))

// user
const DashBoard = lazy(() => import("./pages/User/DashBoard"))
const BuyedProducts = lazy(() => import("./pages/User/BuyedProducts"))
const History = lazy(() => import("./pages/User/History"))
const Uproduct = lazy(() => import("./pages/User/Uproduct"))
const Success = lazy(() => import("./pages/User/Success"))

const App = () => {
  const publicRoutes = [
    { path: "login-admin", element: <AdminLogin /> },
    { path: "login-user", element: <UserLogin /> },
    { path: "register-user", element: <UserRegistration /> },
    { path: "/", element: <Home /> },
    { path: "details/:pid", element: <Details /> }
  ]
  const userRoutes = [
    { path: "user-dashboard", element: <DashBoard /> },
    { path: "user-buyedproducts/:pid", element: <BuyedProducts /> },
    { path: "history", element: <History /> },
    { path: "user-Userproduct", element: <Uproduct /> },
    { path: "success", element: <Success/> }
  ]
  const adminRoutes = [
    { path: "admin-dashboard", element: <Dashboard /> },
    { path: "admin-products", element: <Products /> },
    { path: "admin-allusers", element: <AllUsers /> }
  ]

  return <>
    {
      import.meta.env.VITE_ENV === "dev" && <div className="position-fixed bottom-0 start-0 bg-secondary-subtle">{import.meta.env.VITE_BACKEND_URL}</div>
    }

    <ToastContainer />
    <BrowserRouter>
      <Routes>
        {/* public */}
        <Route path="/" element={<PublicLayout />}>
          {
            publicRoutes.map(item => <Route
              key={`public-${item.path}`}
              index={item.isIndex}
              path={item.isIndex ? "" : item.path}
              element={<ErrorBoundary FallbackComponent={ErrorFeedback}>
                <Suspense fallback={<LoadingFeedback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>}
            />)
          }
        </Route>

        {/* admin */}
        <Route path="/" element={<AdminProtected compo={<AdminLayout />}/>}>
          {
            adminRoutes.map(item => <Route
              key={`admin-${item.path}`}
              index={item.isIndex}
              path={item.isIndex ? "" : item.path}
              element={<ErrorBoundary FallbackComponent={ErrorFeedback}>
                <Suspense fallback={<LoadingFeedback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>}
            />)
          }
        </Route>

        {/* user */}
        <Route path="/" element={<UserProtected compo={<UserLayout />}/>}>
          {
            userRoutes.map(item => <Route
              key={`user-${item.path}`}
              index={item.isIndex}
              path={item.isIndex ? "" : item.path}
              element={<ErrorBoundary FallbackComponent={ErrorFeedback}>
                <Suspense fallback={<LoadingFeedback />}>
                  {item.element}
                </Suspense>
              </ErrorBoundary>}
            />)
          }
        </Route>


        <Route path='*' element={<h1>Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  </>
}

export default App