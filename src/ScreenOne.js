// src/ApiComponent.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ApiComponent = () => {
    const navigate = useNavigate();

    const [productData, setProductData] = useState([null]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const handleNavigate = (product) => {
      //const dataToSend = { id: {productId}, message: 'Hello from Screen One!' };
      //navigate(`/screen-two/${dataToSend.id}/${dataToSend.message}`);
      navigate(`/screen-two`, { state: { product } });
    };

    const handleNavigateBuy = (product) =>{
      navigate(`/create-order`, {state: {product}});
    }

    useEffect(() => {
        axios.get('https://zepto-backends.onrender.com/api/v1/products')
            .then(response => {
                setProductData(response.data);
                setLoading(false);
            })
            .catch(error => {
                setError(error);
                setLoading(false);
            });
    }, []);

    //console.log("kbsjhbj", productData)
    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error.message}</div>;
    }

    return (
        <div>
            <table border={1} className='productList'>
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Product Description</th>
                        <th>Product image</th>
                        <th>Product Price</th>
                        <th>Product Detail</th>
                        <th>Buy</th>
                    </tr>
                </thead>
                <tbody>
                    {productData?.map((data) => (
                        <tr key={data._id}>
                            {/* <td><b>{data.categoryId ? data.categoryId : 'No Category ID'}</b></td> */}
                            <td><b>{data.name}</b></td>
                            <td>{data.description}</td>
                            <td><img src={data.images[0]} /></td>
                            <td><strong>{data.price}</strong></td>
                            <td><button onClick={()=>handleNavigate(data)}>View</button></td>
                            <td><button onClick={()=>handleNavigateBuy(data)}>Buy</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
};

export default ApiComponent;
