import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useGetUserProductDetailsQuery, useOrderPlaceMutation } from "../../redux/apis/userApi";
import { useSelector } from "react-redux";

const BuyedProducts = () => {
    const navigate = useNavigate()
    const { pid } = useParams(); 
    const  user  = useSelector(state => state.auth.user)
  
    const { data, isLoading } = useGetUserProductDetailsQuery(pid);
   
    

    const [orderPlace,{isSuccess,isLoading:orderIsLoading}] = useOrderPlaceMutation()

    useEffect(()=>{
        if(isSuccess){
            navigate("/success")
        }
    },[isSuccess])
   

    if (isLoading) {
        return <div>Loading... <div className="spinner-border text-primary"></div></div>;
    }
    if (orderIsLoading) {
        return <div>please wait... <div className="spinner-border text-primary"></div></div>;
    }


    return <>
    {
        data && <div className="container mt-5">
        <div className="row">
                <div key={data._id} className="col-sm-6 offset-sm-3">
                <div className="card">
                            <img 
                                src={data.productImg} 
                                className="card-img-top" 
                                alt={data.name} 
                                height={200}
                            />
                            <div className="card-body">
                                <h5 className="card-title">{data.name}</h5>
                                <p className="card-text">{data.description}</p>
                                <p className="card-text">Price: ${data.price}</p>
                                <p className="card-text">Quantity: {data.quantity}</p>
                            </div>
                            <div className="card-footer">
                                {
                                    data.user !== user.userId 
                                    &&  
                                    <button onClick={e=>orderPlace({data,productId:pid})}  type="button" class="btn btn-primary">buy now</button>
                                }
                             
                            </div>
                        </div>
                </div>
        </div>
    </div>
    }
     
    </>
};

export default BuyedProducts;