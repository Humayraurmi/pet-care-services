import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';

import { updateProfile } from 'firebase/auth';

const SignUp = () => {

    const { createUser, setUser } = use(AuthContext);

    const location = useLocation();
    const navigate = useNavigate();

    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const validatePassword = (pass) => {
        let errorMessage = '';
        if (pass.length < 6) {
            errorMessage = "Password length must be at least 6 characters.";
        }
        else if (!/[A-Z]/.test(pass)) {
            errorMessage = "Password must contain at least one uppercase letter.";
        }
        else if (!/[a-z]/.test(pass)) {
            errorMessage = "Password must contain at least one lowercase letter.";
        }

        setError(errorMessage);
        return errorMessage === '';
    };


    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photo = form.photo.value;
        const email = form.email.value;

        if (!validatePassword(password)) {
            return;
        }

        createUser(email, password)
            .then((result) => {
                const user = result.user;
                updateProfile(user, {
                    displayName: name,
                    photoURL: photo
                })
                    .then(() => {
                        const updatedUser = { ...user, displayName: name, photoURL: photo };
                        setUser(updatedUser);

                        toast.success('Registration successful! Welcome to WarmPaws.');
                        navigate(location.state ? location.state : '/');
                    })
                    .catch(profileError => {
                        toast.error(`Profile update failed: ${profileError.message}`);
                    });

            })
            .catch((authError) => {
                const errorMessage = authError.message;
                toast.error(errorMessage);
            });
    }

    return (
        <div className='flex justify-center items-center py-20'>
            <div className="card bg-base-100 w-full max-w-sm py-5 shrink-0 shadow-2xl">
                <h2 className='font-semibold text-2xl text-center'>Register Your Account</h2>
                <form onSubmit={handleRegister} className="card-body">
                    <fieldset className="fieldset">

                        <label className="label">Name</label>
                        <input name='name' type="text" className="input input-bordered w-full" placeholder="Name" required />

                        <label className="label">PhotoURL</label>
                        <input name='photo' type="text" className="input input-bordered w-full" placeholder="Photo-URL" required />

                        <label className="label">Email</label>
                        <input name='email' type="email" className="input input-bordered w-full" placeholder="Email" required />

                        <label className="label">Password</label>
                        <input
                            name='password'
                            type="password"
                            className={`input input-bordered w-full ${error ? 'input-error' : ''}`}
                            placeholder="Password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        {error && (
                            <p className="text-red-500 text-sm mt-2">
                                ❌ {error}
                            </p>
                        )}

                        <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        <p className='font-semibold text-center pt-5'>Already Have An Account ? <Link to='/auth/Login' className='text-secondary'>Login</Link></p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default SignUp;