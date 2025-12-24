import React, { useEffect } from 'react'
import { useFormik } from 'formik';
import * as yup from 'yup'
import { toast } from 'react-toastify'
import { Link, useNavigate } from 'react-router-dom';
import { useUserRegisterMutation } from '../../redux/apis/authApi';
import clsx from 'clsx';
// import { handleClasses } from '../../utils/handleClasses';



const UserRegistration = () => {
    const [registerUser, { isSuccess, isLoading }] = useUserRegisterMutation()
    const navigate = useNavigate()
    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            name: "",
            email: "",
            mobile: "",
        },
        validationSchema: yup.object({
            name: yup.string().required("Enter Name"),
            email: yup.string().required("Enter email"),
            mobile: yup.string().required("Enter mobile"),
        }),
        onSubmit: (values, { resetForm }) => {
            registerUser(values)
            resetForm()
        }
    })

    const handleClasses = key => clsx({
        'form-control my-2': true,
        "is-invalid": formik.touched[key] && formik.errors[key],
        "is-valid": formik.touched[key] && !formik.errors[key],
    })
    useEffect(() => {
        if (isSuccess) {
            toast.success("register success")
            navigate('/login-user')
        }
    }, [isSuccess])

    if (isLoading) {
        return <div>
            <div className="spinner-border text-primary">Please wait...</div>
        </div>
    }
    return <>

        <div className="container">
            <div className="row">
                <div className="col-sm-6 offset-3">
                    <div className="card">
                        <div className="card-header text-center">User Registration</div>
                        <div className="card-body">
                            <form onSubmit={formik.handleSubmit}>

                                <input
                                    className={handleClasses('name')}
                                    {...formik.getFieldProps('name')}
                                    type="text"
                                    placeholder='Name' />
                                <span className='invalid-feedback'>{formik.errors.name}</span>
                                <input
                                    className={handleClasses('email')}
                                    {...formik.getFieldProps('email')}
                                    type="email"
                                    placeholder='Email' />
                                <span className='invalid-feedback'>{formik.errors.email}</span>
                                <input
                                    className={handleClasses('mobile')}
                                    {...formik.getFieldProps('mobile')}
                                    placeholder='Mobile no'></input>
                                <span className='invalid-feedback'>{formik.errors.mobile}</span>


                                <button
                                    className='btn btn-primary w-100'
                                    type='submit'>Register</button>
                            </form>
                            <Link className='nav-link text-center p-2' to='/login-user' >Already have an account? Signin</Link>
                        </div>

                    </div>
                </div>
            </div>
        </div>



    </>
}

export default UserRegistration