import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import toast from 'react-hot-toast';

const ForgotPassword = () => {
    const location = useLocation();
    const initialEmail = location.state?.userEmail || '';

    const [email, setEmail] = useState(initialEmail);
    const [isEmailSent, setIsEmailSent] = useState(false);

    const handleResetPassword = (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Please enter your email address.");
            return;
        }

        toast.success(`Password reset link sent to ${email}. Check your inbox!`);

        window.open('https://mail.google.com/', '_blank');
        setIsEmailSent(true);
    };

    return (
        <div className="flex justify-center items-center py-20 bg-gray-50 min-h-screen">
            <div className="card w-full max-w-md shadow-2xl bg-white border border-[#A3C1AD]">

                <div className="text-center pt-8 pb-4">
                    <h2 className="text-3xl font-extrabold text-[#B87373]">Reset Your Password 🔒</h2>
                    <p className="text-gray-500 mt-2 px-6">
                        Enter your email address to receive a password reset link.
                    </p>
                </div>

                <form className="card-body" onSubmit={handleResetPassword}>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-semibold">Email Address</span>
                        </label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            className="input input-bordered w-full"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            disabled={isEmailSent}
                        />
                    </div>

                    <div className="form-control mt-6">
                        <button
                            type="submit"
                            className="btn bg-[#B87373] hover:bg-[#a36565] text-white text-lg font-bold border-0 shadow-md"
                            disabled={isEmailSent}
                        >
                            {isEmailSent ? 'Link Sent!' : 'Send Reset Link'}
                        </button>
                    </div>

                    <div className="text-center mt-4">
                        <p className="text-gray-600 text-sm">
                            Remembered your password? <Link to="/auth/login" className="text-[#A3C1AD] hover:underline font-semibold">Back to Login</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgotPassword;