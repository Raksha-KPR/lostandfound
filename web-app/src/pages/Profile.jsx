import React from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Profile = () => {
    const { user } = useAuth();

    if (!user) return <div className="p-8 text-center">Loading Profile...</div>;

    const isStudent = user.role === 'student';

    return (
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white shadow rounded-2xl overflow-hidden"
            >
                <div className="bg-primary h-32 sm:h-48"></div>
                <div className="relative px-6 pb-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 sm:-mt-24 mb-6 sm:space-x-6">
                        <img
                            src={user.photoURL}
                            alt={user.name}
                            className="h-32 w-32 sm:h-48 sm:w-48 rounded-full border-4 border-white shadow-lg bg-white"
                        />
                        <div className="mt-4 sm:mt-0 text-center sm:text-left">
                            <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{user.role}</p>
                            <p className="text-gray-600">{user.phone || 'No phone provided'}</p>
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Details</h3>
                        <dl className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2">
                            {isStudent ? (
                                <>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">College</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.college}</dd>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">Course</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.course}</dd>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">Batch</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.batch}</dd>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">Student ID</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.id || 'N/A'}</dd>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">Workplace</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.workPlace}</dd>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">Designation</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.designation}</dd>
                                    </div>
                                    <div className="sm:col-span-1">
                                        <dt className="text-sm font-medium text-gray-500">Department</dt>
                                        <dd className="mt-1 text-sm text-gray-900">{user.details?.department}</dd>
                                    </div>
                                </>
                            )}

                            <div className="sm:col-span-2">
                                <dt className="text-sm font-medium text-gray-500">Location</dt>
                                {/* Placeholder static location as requested in requirements "country state city" - assuming generic for now or can be added to profile edit later */}
                                <dd className="mt-1 text-sm text-gray-900">India, Karnataka, Bangalore</dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Profile;
