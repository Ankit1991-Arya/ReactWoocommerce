import React, { useEffect, useState } from 'react';
import axios from 'axios'; // Import axios
import { useLocation } from 'react-router-dom';

const CreateOrder = () => {
    const location = useLocation();
    const { product } = location.state || {};
    console.log("productDetail", product);
    const [productQuantity, setProductQuantity] = useState(1); // Default to 1 for quantity
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [responseData, setResponseData] = useState(null); // To store API response

    // Extract productId from product object
    const productId = product?._id;
    console.log("productId", productId);
    const userId = '66d014d964a222909b45c4b3'; 

    // Retrieve userId from local storage or other sources
    //const userId = localStorage.getItem('userId'); // Adjust this according to how you store userId

    // useEffect(() => {
    //     const authTokenLogin = localStorage.getItem('authToken');
    //     console.log('Buy product login user token:', authTokenLogin);

    //     if (authTokenLogin) {
    //         // You can use the token to make authenticated requests here
    //     } else {
    //         console.log('No auth token found, please log in');
    //     }
    // }, []);

    const handleQuantity = (event) => {
        setProductQuantity(event.target.value);
        console.log('Quantity:', event.target.value);
    }

    const handlePlacedOrder = () => {
        if (!productId || !userId || !productQuantity) {
            console.error('Missing required parameters');
            return;
        }

        setLoading(true);

        const requestBody = {
            userId,
            products: [
                {
                    product: productId,
                    quantity: parseInt(productQuantity, 10)
                }
            ]
        };

        axios.post('https://zepto-backends.onrender.com/api/v1/orders', requestBody)
            .then(response => {
                setResponseData(response.data);
                console.log('Order placed successfully:', response.data);
            })
            .catch(error => {
                setError(error);
                console.error('Error placing order:', error);
            })
            .finally(() => {
                setLoading(false);
            });
    }

    if (!product) {
        return <div>No product data available</div>;
    }

    return (
        <div className='productDetailUpr'>
            <div className='productDetail'>
                <div className='productDetailRght'>
                    <div><strong>Name:</strong> <p>{product.name}</p></div>
                    <div><strong>Price:</strong> <p>{product.price}</p></div>
                    <input
                        type='number'
                        value={productQuantity}
                        placeholder='Quantity'
                        onChange={handleQuantity}
                    />
                    <button onClick={handlePlacedOrder} disabled={loading}>
                        {loading ? 'Processing...' : 'Buy Now'}
                    </button>
                    {error && <p>Error: {error.message}</p>}
                    {responseData && <p>Order Response: {JSON.stringify(responseData)}</p>}
                </div>
            </div>
        </div>
    );
};

export default CreateOrder;
