import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const { signIn } = use(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    console.log(location)
    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;
        console.log(email, password);
        signIn(email, password).then((result) => {
            const user = result.user;
            console.log(user);
            navigate(`${location.state ? location.state : '/'}`)
        })
            .catch((error) => {
                const errorMessage = error.message;
                toast.error(errorMessage);
            });

    }
    return (
        <div className='flex justify-center items-center'>
            <div className="card bg-base-100 w-full max-w-sm py-5 shrink-0 shadow-2xl">
                <h2 className='font-semibold text-2xl text-center'>Login Your Account</h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" />
                        <div className='mt-2'>
                            <Link 
                                to="/auth/forgot-password" 
                                state={{ userEmail: email }} // ✅ এখানে ইমেল ডেটা পাঠানো হচ্ছে
                                className="link link-hover text-[#B87373] hover:text-[#a36565] font-medium"
                            >
                                Forgot password?
                            </Link>
                        </div>
                        <button type='submit' className="btn btn-neutral mt-4">Login</button>
                        <p className='font-semibold text-center pt-5'>Don't Have An Account ? <Link to='/auth/signup' className='text-secondary'>Register</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Login;