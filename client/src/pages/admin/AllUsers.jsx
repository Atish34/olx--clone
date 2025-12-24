import React, { useEffect } from 'react'
import { useAdminUserBlockUnBlockMutation, useLazyGetUsersQuery } from '../../redux/apis/adminApi'
import { toast } from "react-toastify"


const AllUsers = () => {
    const [getAllUsers, { data, isSuccess, isLoading }] = useLazyGetUsersQuery()
    const [updateUser,{isSuccess:userIsSuccess}] = useAdminUserBlockUnBlockMutation()

    
    useEffect(()=>{
        if(userIsSuccess){
            toast.success("update user success")
        }
    },[userIsSuccess])

    if (isLoading) {
        <div>Please wait.... <div class="spinner-border text-primary"></div></div>
    }

    useEffect(() => {
        getAllUsers()
    }, [])

    useEffect(() => {
        if (isSuccess) {
            // toast.success("customer fetch success")
        }
    }, [isSuccess])
    return <>


        <div className="container mt-5">
            {
                data && <table className='table table-bordered table-striped table-hover'>
                    <thead>
                        <tr>
                            <th>Customer name</th>
                            <th>Mobile</th>
                            <th>Email</th>
                            <th>isActive</th>
                            {/* <th>Address</th> */}
                            {/* <th>City</th> */}
                            {/* <th>Gender</th> */}
                            {/* <th>isActive</th> */}
                            {/* <th>Actions</th> */}
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map(item => <tr  className={`${item.isActive ? "table-success" : "table-danger" }`} 
                             key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.mobile}</td>
                                <td>{item.email}</td>
                                <td>
                                <select onChange={e=>updateUser({_id:item._id,isActive:e.target.value})}
                                value={item.isActive} className="form-control">
                                    <option value={true}>Active</option>
                                    <option value={false}>InActive</option>
                                </select>
                              </td>
                                {/* <td>{item.city}</td> */}
                                {/* <td>{item.address.substring(0, 20)}...</td> */}
                                {/* <td>{item.gender}</td> */}
                                {/* <td>
                                       
                                   </td> */}


                            </tr>)
                        }
                    </tbody>
                </table>
            }
        </div>
    </>
}

export default AllUsers