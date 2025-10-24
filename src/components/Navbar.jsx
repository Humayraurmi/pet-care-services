import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userIcon from '../assets/user.png'
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';

const Navbar = () => {
    const { user, logOut } = use(AuthContext);
    const handleLogout = () => {
        console.log('user trying to logout');
        logOut().then(() => {
            toast.success("You Logged Out Successfully")
        }).catch((error) => {
            console.log(error);
            toast.error('Logout failed.')
        });
    }
    const links = (
        <>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/services'>Services</NavLink></li>
            <li><NavLink to='/profile'>My Profile</NavLink></li>
        </>
    );

    return (
        <nav className="w-11/12 mx-auto bg-gray-100 shadow-sm flex flex-col sm:flex-row items-center justify-between py-3 px-5 gap-3">
            <div className="flex w-full sm:w-auto items-center justify-between">
                <Link
                    to="/"
                    className="text-3xl font-bold text-gray-800"
                >
                    <span className="text-[#B87373]">Warm</span>
                    Paws
                </Link>
                <div className="dropdown sm:hidden">
                    <div tabIndex={0} role="button" className="btn btn-ghost">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
            </div>

            <div className="hidden sm:flex flex-1 justify-center">
                <ul className="menu menu-horizontal flex gap-6">
                    {links}
                </ul>
            </div>
            <div className="flex items-center gap-2 justify-end w-full sm:w-auto">
                <div className="tooltip tooltip-bottom" data-tip={user ? user.displayName || "User" : "Guest"}>
                    <img
                        src={user ? user.photoURL : userIcon}
                        alt="User"
                        className="w-8 h-8 rounded-full border border-gray-300"
                    />
                </div>

                {user ? <button onClick={handleLogout} className="btn btn-primary px-6 text-white">LogOut</button> : <Link to='/auth/login' className="btn btn-primary px-6 text-white">Login</Link>}

            </div>
        </nav>
    );
};

export default Navbar;
