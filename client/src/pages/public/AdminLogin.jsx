import { useFormik } from "formik";
import { toast } from "react-toastify";
import * as yup from "yup";
import { handleClasses } from "../../utils/handleClasses";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAdminSigninMutation, useAdminVerifyOtpMutation } from "../../redux/apis/authApi";

const AdminLogin = () => {
    const [showOtp, setShowOtp] = useState(false);

    // Make sure the hooks are always called, even if conditions change
    const [verifyOTP, { isSuccess, isError, error, isLoading }] = useAdminVerifyOtpMutation();
    const navigate = useNavigate();
    const [signIn, {
        isSuccess: adminSigninSuccess,
        isError: adminSigninIsError,
        error: adminSigfninError,
        isLoading: adminSigninIsLoading
    }] = useAdminSigninMutation();

    const formik = useFormik({
        initialValues: {
            userName: "",
            otp: "",
        },
        validationSchema: yup.object({
            userName: yup.string().required(),
            otp: yup.string(),
        }),
        onSubmit: (values, { resetForm }) => {
            if (showOtp) {
                verifyOTP(values);
            } else {
                signIn(values);
            }
        }
    });

    // Handle success for signin
    useEffect(() => {
        if (adminSigninSuccess) {
            formik.setFieldValue("otp", "");
            setShowOtp(true);
            toast.success("Please verify OTP");
        }
    }, [adminSigninSuccess]);


    // Handle success for OTP verification
    useEffect(() => {
        if (isSuccess) {
            navigate("/admin-dashboard");
        }
    }, [isSuccess]);

    // Handle error for OTP verification
   

    
    // Check if already logged in
    useEffect(() => {
        const user = localStorage.getItem("olx-admin");
        if (user) {
            navigate("/admin-dashboard");
        }
    }, [navigate]);
    
    if (adminSigninIsLoading || isLoading) {
        return <p>Please Wait ....</p>
    }
    
    return (
        <form onSubmit={formik.handleSubmit}>
            <div className="container">
                <div className="row">
                    <div className="col-sm-6 offset-sm-3">
                        <div className="card">
                            <div className="card-header">Login</div>
                            <div className="card-body">
                                {/* Ensure hooks are not conditionally called */}
                                <div>
                                    {showOtp ? (
                                        <>
                                            <label htmlFor="otp" className="form-label">Enter OTP</label>
                                            <input
                                                type="text"
                                                {...formik.getFieldProps("otp")}
                                                className={handleClasses(formik, "otp")}
                                                id="otp"
                                                placeholder="Enter Your OTP"
                                            />
                                            <div className="valid-feedback">Looks good!</div>
                                            <div className="invalid-feedback">{formik.errors.otp}</div>
                                        </>
                                    ) : (
                                        <>
                                            <label htmlFor="email" className="form-label">Enter Email Or Mobile Number</label>
                                            <input
                                                type="text"
                                                {...formik.getFieldProps("userName")}
                                                className={handleClasses(formik, "userName")}
                                                id="email"
                                                placeholder="Enter Your Email Or Mobile Number"
                                            />
                                            <div className="valid-feedback">Looks good!</div>
                                            <div className="invalid-feedback">{formik.errors.userName}</div>
                                        </>
                                    )}
                                </div>
                                <button type="submit" className="btn btn-primary w-100 mt-3">
                                    {showOtp ? "Verify OTP" : "Login"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </form>
    );
};

export default AdminLogin;
