import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useGetPubliceProductsQuery } from '../../redux/apis/publicApi'


const Home = () => {
    const {data,isLoading} = useGetPubliceProductsQuery()
    
    const orderedProductIds = data?.order?.map(order => order.product.toString());

    const filteredProducts = data?.result.filter(item => !orderedProductIds.includes(item._id.toString()));


    if (isLoading) {
        return <div>Please wait.... <div className="spinner-border text-primary"></div></div>
    }

    return (
        <>
            <div className="container mt-5">
                {
                    filteredProducts && (
                        <div className="row">
                            {filteredProducts.map(item => (
                                <div key={item._id} className="col-md-4 mb-4">
                                    <Link to={`/details/${item._id}`} className='text-decoration-none'>
                                    <div className="card">
                                        <img 
                                            src={item.productImg} 
                                            className="card-img-top" 
                                            alt={item.name} 
                                            height={200}
                                            />
                                        <div className="card-body">
                                            <h5 className="card-title">{item.name}</h5>
                                            <p className="card-text">{item.description}</p>
                                            <p className="card-text">Price: ${item.price}</p>
                                            <p className="card-text">Quantity: {item.quantity}</p>
                                        </div>
                                    </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    )
                }
            </div>
        </>
    )
}

export default Home
