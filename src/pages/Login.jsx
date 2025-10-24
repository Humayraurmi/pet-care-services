import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';
import { FaGoogle } from 'react-icons/fa';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { signIn, googleSignIn } = use(AuthContext);

    const location = useLocation();
    const navigate = useNavigate();
    const handleLogin = (e) => {
        e.preventDefault();

        signIn(email, password)
            .then((result) => {
                const user = result.user;
                // console.log(user);
                toast.success('Login successful! Welcome back.');
                navigate(location.state ? location.state : '/');
            })
            .catch((error) => {
                const errorMessage = error.message;
                toast.error(errorMessage);
            });
    }

    const handleGoogleLogin = () => {
        googleSignIn()
            .then(result => {
                const user = result.user;
                // console.log(user);
                toast.success('Google Login successful!');
                navigate(location.state ? location.state : '/');
            })
            .catch(error => {
                const errorMessage = error.message;
                toast.error(`Google Login Failed: ${errorMessage}`);
            })
    }

    return (
        <div className='flex justify-center items-center py-20'>
            <div className="card bg-base-100 w-full max-w-sm py-5 shrink-0 shadow-2xl">
                <h2 className='font-semibold text-2xl text-center'>Login Your Account</h2>

                <form onSubmit={handleLogin} className="card-body pb-0">
                    <fieldset className="fieldset">

                        <label className="label">Email</label>
                        <input
                            name='email'
                            type="email"
                            className="input input-bordered w-full"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <label className="label">Password</label>
                        <input
                            name='password'
                            type="password"
                            className="input input-bordered w-full"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className='mt-2'>
                            <Link
                                to="/auth/forgot-password"
                                state={{ userEmail: email }}
                                className="link link-hover text-[#B87373] hover:text-[#a36565] font-medium"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        <button type='submit' className="btn btn-neutral mt-4 bg-[#A3C1AD] hover:bg-[#90a996] text-white border-0">Login</button>
                        <div className="px-8 p-4">
                            <div className="divider text-gray-400">OR</div>
                            <button
                                onClick={handleGoogleLogin}
                                className="btn w-full bg-blue-300 border border-gray-300 hover:bg-gray-100 text-gray-700 font-semibold shadow-md"
                            >
                                <FaGoogle className='text-xl text-red-500' />
                                Login with Google
                            </button>
                        </div>
                        <p className='font-semibold text-center pt-5'>Don't Have An Account ? <Link to='/auth/signup' className='text-secondary'>Register</Link></p>
                    </fieldset>
                </form>


            </div>
        </div>
    );
};

export default Login;