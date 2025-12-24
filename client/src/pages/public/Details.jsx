import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useGetPubliceProductsDetailsQuery } from "../../redux/apis/publicApi";

const Details = () => {
    const navigate = useNavigate()
    const { pid } = useParams(); // Get the productId from the URL
    
    const { data, isLoading } = useGetPubliceProductsDetailsQuery(pid);

    


    if (isLoading) {
        return <div>Loading... <div className="spinner-border text-primary"></div></div>;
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
                              <Link to={`/user-buyedproducts/${data._id}`}><button type="button" class="btn btn-primary">Checkout</button></Link>
                            </div>
                        </div>
                </div>
        </div>
    </div>
    }
     
    </>
};

export default Details;