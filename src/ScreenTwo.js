// src/ScreenTwo.js
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
const ScreenTwo = () => {
    const location = useLocation();
    const { product } = location.state || {};
    console.log("ProductData", product);
    
    useEffect(() => {
        const authTokenLogin = localStorage.getItem('authToken');
        console.log('Buy product login user token:', authTokenLogin);
    
        if (authTokenLogin) {
          // You can use the token to make authenticated requests here
        } else {
          console.log('No auth token found, please log in');
        }
      }, []);

    if (!product) {
        return <div>No product data available</div>;
    } 
    return (
        <div className='productDetailUpr'>
            <div className='productDetail'>
                <div className='productDetailLeft'><img src={product.images[0]} alt={product.name} /></div>
                <div className='productDetailRght'>
                    <div><strong>Name:</strong> <p>{product.name}</p></div>
                    <div><strong>Description:</strong> <p>{product.description}</p></div>
                    <div><strong>Price:</strong> <p>{product.price}</p></div>
                    <div><button>Buy now</button></div>
                </div>
            </div>
        </div>
    );
};

export default ScreenTwo;
