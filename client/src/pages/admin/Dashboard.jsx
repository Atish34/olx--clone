import React, { useEffect } from 'react'
import { useAdminGetOrderQuery } from '../../redux/apis/adminApi';

const Dashboard = () => {
    const {data} = useAdminGetOrderQuery()
   console.log(data);
   
    return <>
    {
        data && <table class="table table-striped table-brdered">
          <thead>
            <tr>
              <th>name</th>
              <th>price</th>
              <th>description</th>
              <th>quantity</th>
              <th>image</th>
              <th>buyer name</th>
              <th>buyer mobile</th>
              <th>buyer email</th>
              <th>seller name</th>
              <th>seller mobile</th>
              <th>seller email</th>
            </tr>
          </thead>
          <tbody>
           {
            data && data.map(item => <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.description}</td>
                <td>{item.quantity}</td>
                <td><img src={item.productImg} alt="" height={100}/></td>
                <td>{item.user.name}</td>
                <td>{item.user.email}</td>
                <td>{item.user.mobile}</td>
                <td>{item.product.user.name}</td>
                <td>{item.product.user.email}</td>
                <td>{item.product.user.mobile}</td>
            </tr> )
           
           }
          </tbody>
        </table>
    }
    </>
}

export default Dashboard