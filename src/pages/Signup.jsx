
import React, { useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Signup = () => {

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const dispatch = useDispatch()
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        emailId: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignup = async (e) => {

        e.preventDefault();

        setIsLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        try {
            const res = await axiosClient.post("/signup", formData);

             dispatch(addUser(res.data.data))


           
             return navigate("/profile")

        } catch (err) {

            console.log("Full Error:", err.response?.data);

            setErrorMessage(
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message
            );

        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-5">

            <div className="card lg:card-side bg-base-200 shadow-2xl w-full max-w-4xl overflow-hidden">

                {/* Left Section */}

                <div className="card-body justify-center bg-primary text-primary-content lg:w-1/2 p-10">

                    <h1 className="text-4xl font-bold">
                        DevTinder ❤️
                    </h1>

                    <h2 className="text-2xl font-semibold mt-6">
                        Join Developer Community!
                    </h2>

                    <p className="mt-3 opacity-80">
                        Create your account, connect with developers,
                        share ideas and build meaningful connections.
                    </p>

                    <div className="mt-8">
                        <span className="badge badge-secondary p-4">
                            Connect. Code. Grow.
                        </span>
                    </div>

                </div>

                {/* Right Section */}

                <div className="card-body lg:w-1/2 p-8">

                    <h2 className="text-3xl font-bold text-center">
                        Create Account
                    </h2>

                    <p className="text-center text-base-content/60 mt-2">
                        Sign up to join DevTinder
                    </p>

                    <form onSubmit={handleSignup} className="space-y-4 mt-6">

                        <div>
                            <label className="label">
                                <span className="label-text font-medium">
                                    First Name
                                </span>
                            </label>

                            <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                placeholder="Enter first name"
                                className="input input-bordered w-full"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="label">
                                <span className="label-text font-medium">
                                    Last Name
                                </span>
                            </label>

                            <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                placeholder="Enter last name"
                                className="input input-bordered w-full"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="label">
                                <span className="label-text font-medium">
                                    Email Address
                                </span>
                            </label>

                            <input
                                type="email"
                                name="emailId"
                                value={formData.emailId}
                                placeholder="Enter your email"
                                className="input input-bordered w-full"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label className="label">
                                <span className="label-text font-medium">
                                    Password
                                </span>
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                placeholder="Create password"
                                className="input input-bordered w-full"
                                onChange={handleChange}
                                required
                            />
                        </div>

                        {errorMessage && (
                            <div className="alert alert-error">
                                {errorMessage}
                            </div>
                        )}

                        {successMessage && (
                            <div className="alert alert-success">
                                {successMessage}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="btn btn-primary w-full text-base mt-4"
                            disabled={isLoading}
                        >
                            {isLoading ? "Signing up..." : "Create Account"}
                        </button>

                    </form>

                    <div className="divider">OR</div>

                    <p className="text-center text-sm">
                        Already have an account?

                        <button
                            className="link link-secondary font-semibold ml-1"
                            onClick={() => navigate("/login")}
                        >
                            Login
                        </button>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Signup;
