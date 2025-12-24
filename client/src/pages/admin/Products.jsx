import React, { useEffect } from 'react'
import { toast } from "react-toastify"
import { useLazyGetAdminproductsQuery } from '../../redux/apis/adminApi'


const Products = () => {
    const [getProducts, { data, isSuccess, isLoading }] = useLazyGetAdminproductsQuery()
    if (isLoading) {
        <div>Please wait.... <div class="spinner-border text-primary"></div></div>
    }
    useEffect(() => {
        getProducts()
    }, [])
    useEffect(() => {
        if (isSuccess) {
            toast.success("Product fetch success")
        }
    }, [isSuccess])
    return <>

        <div className="container mt-5">
            {
                data && <table className="table table-bordered table-striped table-hover">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Description</th>
                            <th>Poduct Image</th>
                            <th>quantity</th>
                            <th>seller name</th>
                            <th>seller email</th>
                            <th>seller mobile</th>

                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.result.map(item => <tr key={item._id}>
                                <td>{item.name}</td>
                                <td>{item.price}</td>
                                <td>{item.description}</td>
                                <td>
                                    <img src={item.productImg} height={120} className='mx-2 rounded' alt="" />
                                </td>
                                <td>{item.quantity}</td>
                                <td>{item.user.name}</td>
                                <td>{item.user.email}</td>
                                <td>{item.user.mobile}</td>

                            </tr>)
                        }
                    </tbody>
                </table>
            }
        </div>
    </>
}

export default Products