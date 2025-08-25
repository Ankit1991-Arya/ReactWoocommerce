import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ApiComponent = () => {
    const navigate = useNavigate();
    const [categoryData, setcategoryData] = useState([null]);
    const [productData, setProductData] = useState();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [categoryId, setCategoryId] = useState();

    const handleNavigate = (product) => {
        navigate(`/screen-two`, { state: { product } });
    };

    useEffect(() => {
        axios.get('https://zepto-backends.onrender.com/api/v1/categories')
            .then(response => {
                setcategoryData(response.data);
                //setLoading(false);
            })
            .catch(error => {
                setError(error);
                //setLoading(false);
            });

        axios.get('https://zepto-backends.onrender.com/api/v1/products')
            .then(response => {
                setProductData(response.data);
                //setLoading(false);
            })
            .catch(error => {
                setError(error);
                //setLoading(false);
            });

    }, []);
    const handleCategoryFilter = (catId) => {
        //alert(catId);
        setCategoryId(catId);
    }
    return (
        <div>
            <h2>Category product data</h2>
            <ul>
                {categoryData?.map((data) => (
                    <li onClick={() => handleCategoryFilter(data._id)} key={data?._id} id={data?._id}><a>{data?.name}</a></li>
                ))}
            </ul>
            <table border={1} className='productList'>
                <thead>
                    <tr>
                        <th>Product Name</th>
                        <th>Product Description</th>
                        <th>Product image</th>
                        <th>Product Detail</th>
                    </tr>
                </thead>

                {productData?.filter((data) => data.categoryId && data.categoryId._id == categoryId)
                    .map((item, key) => {
                        return (
                            <tbody>
                                <tr key={item._id}>
                                    <td><b>{item.name}</b></td>
                                    <td>{item.description}</td>
                                    <td><img src={item.images[0]} /></td>
                                    <td><button onClick={() => handleNavigate(item)}>View all Product</button></td>
                                </tr>
                            </tbody>
                        )
                    })
                }


            </table>
        </div>
    );
};

export default ApiComponent;
