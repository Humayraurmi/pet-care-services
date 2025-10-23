import React, { use, useState, useEffect } from 'react';
import { AuthContext } from '../provider/AuthProvider';
import toast from 'react-hot-toast';
import { updateProfile } from 'firebase/auth';
import { FaUserEdit, FaEnvelope } from 'react-icons/fa';

const MyProfile = () => {
    const { user, setUser, auth } = use(AuthContext);
    const [isEditing, setIsEditing] = useState(false);

    const [newName, setNewName] = useState(user?.displayName || '');
    const [newPhotoURL, setNewPhotoURL] = useState(user?.photoURL || '');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user) {
            setNewName(user.displayName || '');
            setNewPhotoURL(user.photoURL || '');
        }
    }, [user]);

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        setLoading(true);

        const currentUser = auth?.currentUser;

        if (!currentUser) {
            toast.error("You must be logged in to update your profile.");
            setLoading(false);
            return;
        }

        updateProfile(currentUser, {
            displayName: newName,
            photoURL: newPhotoURL
        })
            .then(() => {
                const updatedUser = {
                    ...user,
                    displayName: newName,
                    photoURL: newPhotoURL
                };
                setUser(updatedUser);

                toast.success("Profile updated successfully!");
                setIsEditing(false);
            })
            .catch((error) => {
                console.error(error);
                toast.error(`Failed to update profile: ${error.message}`);
            })
            .finally(() => {
                setLoading(false);
            });
    };


    return (
        <div className="flex justify-center py-16 bg-gray-50 min-h-screen">
            <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-2xl border-t-4 border-[#B87373]">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-8 flex items-center justify-center">
                    <FaUserEdit className='mr-3 text-[#A3C1AD]' /> My Profile
                </h2>

                <div className="flex flex-col items-center space-y-4 pb-8 border-b border-gray-200">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#B87373] shadow-lg">
                        <img
                            src={user?.photoURL || "https://i.ibb.co/31zH5xZ/default-user.png"}
                            alt={user?.displayName || 'User'}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <p className="text-2xl font-bold text-gray-800">{user?.displayName || "User Name Not Set"}</p>
                    <p className="text-lg text-gray-600 flex items-center">
                        <FaEnvelope className='mr-2 text-[#A3C1AD]' /> {user?.email}
                    </p>
                </div>

                <div className="text-center mt-6">
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="btn bg-[#A3C1AD] hover:bg-[#90a996] text-white border-0 text-lg px-8 py-3 rounded-full shadow-md"
                    >
                        {isEditing ? "Cancel Update" : "Update Profile"}
                    </button>
                </div>

                {isEditing && (
                    <form onSubmit={handleUpdateProfile} className="mt-8 p-6 bg-gray-100 rounded-lg shadow-inner">
                        <h3 className="text-xl font-semibold mb-4 text-gray-700">Edit Your Details</h3>

                        <div className="mb-4">
                            <label className="label">Name</label>
                            <input
                                type="text"
                                value={newName}
                                onChange={(e) => setNewName(e.target.value)}
                                className="input input-bordered w-full"
                                placeholder="Enter new name"
                                required
                            />
                        </div>

                        <div className="mb-6">
                            <label className="label">Photo URL</label>
                            <input
                                type="url"
                                value={newPhotoURL}
                                onChange={(e) => setNewPhotoURL(e.target.value)}
                                className="input input-bordered w-full"
                                placeholder="Enter new photo URL"
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-block bg-[#B87373] hover:bg-[#a36565] text-white border-0"
                            disabled={loading}
                        >
                            {loading ? 'Updating...' : 'Save Changes'}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default MyProfile;