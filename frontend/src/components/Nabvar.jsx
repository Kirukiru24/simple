import React from 'react';
import { Link, useNavigate } from 'react-router-dom';


const Navbar =() => {

    const navigate = useNavigate();

    return (
        <nav className="w-full bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <h1 className="text-xl font-bold text-gray-800">MyApp</h1>
                    </div>
                    <div className="flex space-x-4">
                        <Link to="/" className="text-gray-800 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                            Home
                        </Link>
                        <Link to="/about" className="text-gray-800 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium">
                            About
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
export default Navbar;