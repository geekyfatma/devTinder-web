
import { useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [emailId, setEmailId] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // const handleLogin = async (e) => {
    //     e.preventDefault();

    //     try {
    //         setIsLoading(true);
    //         setErrorMessage("");

    //         const response = await axiosClient.post("/login", {
    //             emailId,
    //             password
    //         });
            
    //         console.log("Login Response:", response.data);
            
    //         dispatch(addUser(response.data.data));
    //         navigate("/feed");

    //         const loggedInUser = response.data.data;

    //         if (!loggedInUser) {
    //             throw new Error("User details not received from server");
    //         }

    //         // Save user in Redux
    //         dispatch(addUser(loggedInUser));

    //         // Navigate to Feed
    //         navigate("/feed");

    //     } catch (err) {
    //         console.log("Login Error:", err.response?.data || err);

    //         setErrorMessage(
    //             err.response?.data?.message ||
    //             err.response?.data?.error ||
    //             err.message
    //         );

    //     } finally {
    //         setIsLoading(false);
    //     }
    // };
    const handleLogin = async (e) => {
        e.preventDefault();
    
        try {
            setIsLoading(true);
            setErrorMessage("");
    
            const response = await axiosClient.post("/login", {
                emailId,
                password
            });
    
            console.log("Login Response:", response.data);
    
            const loggedInUser = response.data;
    
            if (!loggedInUser?._id) {
                throw new Error("User details not received from server");
            }
    
            // Save user in Redux
            dispatch(addUser(loggedInUser));
    
            // Navigate to Feed
            navigate("/feed");
    
        } catch (err) {
            console.log("Login Error:", err.response?.data || err);
    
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
                        Find Your Developer Connection!
                    </h2>

                    <p className="mt-3 opacity-80">
                        Connect with developers, share ideas and
                        build meaningful connections.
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
                        Welcome Back!
                    </h2>

                    <p className="text-center text-base-content/60 mt-2">
                        Login to your DevTinder account
                    </p>

                    <form onSubmit={handleLogin} className="space-y-4 mt-6">

                        <div>
                            <label className="label">
                                <span className="label-text font-medium">
                                    Email Address
                                </span>
                            </label>

                            <input
                                type="email"
                                value={emailId}
                                placeholder="Enter your email"
                                className="input input-bordered w-full"
                                onChange={(e) => setEmailId(e.target.value)}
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
                                value={password}
                                placeholder="Enter your password"
                                className="input input-bordered w-full"
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {errorMessage && (
                            <div className="alert alert-error">
                                {errorMessage}
                            </div>
                        )}

                        <div className="flex justify-between items-center text-sm">

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="checkbox checkbox-primary checkbox-sm"
                                />
                                Remember me
                            </label>

                            <a className="link link-primary">
                                Forgot Password?
                            </a>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-full text-base mt-4"
                            disabled={isLoading}
                        >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    <div className="divider">OR</div>

                    <p className="text-center text-sm">
                        Don't have an account?

                        <a
                            className="link link-secondary font-semibold ml-1 cursor-pointer"
                            onClick={() => navigate("/signup")}
                        >
                            Sign Up
                        </a>
                    </p>

                </div>
            </div>
        </div>
    );
};

export default Login;
