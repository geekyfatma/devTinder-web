
import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";
import axiosClient from "../utils/axiosClient";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";

const EditProfile = ({ user }) => {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
        about: "",
        photoUrl: "",
        skills: ""
    });

    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                age: user.age || "",
                gender: user.gender || "",
                about: user.about || "",
                photoUrl: user.photoUrl || "",
                skills: user.skills?.join(", ") || ""
            });
        }
    }, [user]);



    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const dispatch = useDispatch();
    const [selectedImage, setSelectedImage] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setMessage("");
    };

    // const handleSubmit = (e) => {
    //     e.preventDefault();

    //     // Abhi backend API connect karenge.
    //     setMessage("Profile details are ready to save!");
    // };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const updatedData = {
                ...formData,
                skills: formData.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean),
            };

            console.log("Sending data:", updatedData);

            const response = await axiosClient.patch(
                "/profile/edit",
                updatedData
            );

            console.log("API response:", response.data);

            dispatch(addUser(response?.data?.data));

            setMessage("Profile updated successfully!");
            setError("");
        } catch (error) {
            console.log("Update error:", error.response?.data || error);
            setError(error.response?.data?.message || error.message);
            setMessage("");
        }
    };
    const handleImageChange = (e) => {
        const file = e.target.files[0];
    
        if (!file) return;
    
        setSelectedImage(file);
    
        const reader = new FileReader();
    
        reader.onloadend = () => {
            localStorage.setItem("profileImage", reader.result);
        };
    
        reader.readAsDataURL(file);
    };

    const handleReset = () => {
        if (user) {
            setFormData({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                age: user.age || "",
                gender: user.gender || "",
                about: user.about || "",
                photoUrl: user.photoUrl || "",
                skills: user.skills?.join(", ") || ""
            });
        }

        setSelectedImage(null);
        setMessage("");
        setError("");
    };

    return (
        <div className="min-h-screen bg-base-400 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold">
                        Edit Profile
                    </h1>

                    <p className="text-base-content/60 mt-2">
                        Update your information and make your profile stand out.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        {/* Left Profile Card */}
                        <div className="md:col-span-1">
                            <div className="card bg-base-100 shadow-xl">
                                <div className="card-body items-center text-center">

                                    <div className="avatar">
                                        <div className="w-36 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                                            {selectedImage ? (
                                                <img src={URL.createObjectURL(selectedImage)} alt="Profile" />
                                            ) : formData.photoUrl ? (
                                                <img src={formData.photoUrl} alt="Profile" />
                                            ) : (
                                                <div className="bg-primary/10 w-full h-full flex items-center justify-center text-5xl">
                                                    👤
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <h3 className="text-xl font-bold mt-4">
                                        {formData.firstName || "Your Name"}{" "}
                                        {formData.lastName}
                                    </h3>

                                    <p className="text-sm text-base-content/60">
                                        {formData.age
                                            ? `${formData.age} years old`
                                            : "Your age"}
                                    </p>

                                    <div className="divider"></div>

                                    <div className="w-full text-left">
                                        <h3 className="font-semibold mb-2">
                                            About Me
                                        </h3>

                                        <p className="text-sm text-base-content/60 break-words">
                                            {formData.about || "Your bio will appear here."}
                                        </p>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* Right Edit Form */}
                        <div className="md:col-span-2">
                            <div className="card bg-base-100 shadow-xl">
                                <div className="card-body">

                                    <h2 className="text-xl font-bold mb-2">
                                        Personal Information
                                    </h2>

                                    {/* First & Last Name */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <div>
                                            <label className="label">
                                                <span className="label-text font-semibold">
                                                    First Name
                                                </span>
                                            </label>

                                            <input
                                                type="text"
                                                name="firstName"
                                                placeholder="Enter first name"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                className="input input-bordered w-full"
                                            />
                                        </div>

                                        <div>
                                            <label className="label">
                                                <span className="label-text font-semibold">
                                                    Last Name
                                                </span>
                                            </label>

                                            <input
                                                type="text"
                                                name="lastName"
                                                placeholder="Enter last name"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                className="input input-bordered w-full"
                                            />
                                        </div>
                                    </div>

                                    {/* Age & Gender */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <div>
                                            <label className="label">
                                                <span className="label-text font-semibold">
                                                    Age
                                                </span>
                                            </label>

                                            <input
                                                type="number"
                                                name="age"
                                                min="18"
                                                placeholder="Enter age"
                                                value={formData.age}
                                                onChange={handleChange}
                                                className="input input-bordered w-full"
                                            />
                                        </div>

                                        <div>
                                            <label className="label">
                                                <span className="label-text font-semibold">
                                                    Gender
                                                </span>
                                            </label>

                                            <select
                                                name="gender"
                                                value={formData.gender}
                                                onChange={handleChange}
                                                className="select select-bordered w-full"
                                            >
                                                <option value="">Select Gender</option>
                                                <option value="Male">Male</option>
                                                <option value="Female">Female</option>
                                                <option value="Other">Other</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-q gap-4">
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="file-input file-input-bordered file-input-primary w-full"
                                        />
                                    </div>

                                    {/* About */}
                                    <div>
                                        <label className="label">
                                            <span className="label-text font-semibold">
                                                About Me
                                            </span>
                                        </label>

                                        <textarea
                                            name="about"
                                            value={formData.about}
                                            onChange={handleChange}
                                            placeholder="Tell something about yourself..."
                                            className="textarea textarea-bordered w-full h-32"
                                        />
                                    </div>

                                    {/* Skills */}
                                    <div>
                                        <label className="label">
                                            <span className="label-text font-semibold">
                                                Interests & Skills
                                            </span>
                                        </label>

                                        <input
                                            type="text"
                                            name="skills"
                                            value={formData.skills}
                                            onChange={handleChange}
                                            placeholder="React, JavaScript, Music, Travel..."
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    {/* Message */}
                                    {message && (
                                        <div className="alert alert-success mt-3">
                                            <span>{message}</span>
                                        </div>
                                    )}

                                    {/* Buttons */}
                                    <div className="flex flex-wrap justify-end gap-3 mt-6">

                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            className="btn btn-ghost"
                                        >
                                            Reset
                                        </button>

                                        <button
                                            type="submit"
                                            className="btn btn-primary px-8"

                                        >
                                            Save Profile
                                        </button>

                                    </div>

                                </div>
                            </div>
                        </div>

                    </div>
                </form>
            </div>


        </div>
    );
};

export default EditProfile;
