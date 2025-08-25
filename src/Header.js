import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const navigation = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem('authToken');
        navigation('/login');
    }
    return (
        <div>
            <nav>
                <ul>
                    <li>
                        <Link to="login">LoginForm</Link>
                    </li>
                    <li>
                        <Link to="registration">Registration</Link>
                    </li>
                    <li>
                        <Link to="screen-one">See all products</Link>
                    </li>
                    <li>
                        <Link to="category-listing">Product Listing</Link>
                    </li>
                    <li>
                        <Link to="category-listing">Category Listing</Link>
                    </li>
                    {/* <li>
                        <Link to="create-order">Create Order</Link>
                    </li> */}
                </ul>
            </nav>
            <button onClick={handleLogout} >Logout</button>
        </div>
    );
};

export default Header;
