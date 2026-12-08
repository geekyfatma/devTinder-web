
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import axiosClient from "../utils/axiosClient";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        age: "",
        gender: "",
        about: "",
        photoUrl: "",
        skills: "",
    });

    const [selectedImage, setSelectedImage] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    // Load existing user data
    useEffect(() => {
        if (user) {
            setFormData({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                age: user.age || "",
                gender: user.gender || "",
                about: user.about || "",
                photoUrl: user.photoUrl || "",
                skills: user.skills?.join(", ") || "",
            });
        }
    }, [user]);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        setMessage("");
        setError("");
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image.");
            return;
        }

        setSelectedImage(file);
        setMessage("");
        setError("");
    };

    // Handle profile update
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setIsLoading(true);
            setError("");
            setMessage("");

            const updatedData = {
                ...formData,
                age: formData.age ? Number(formData.age) : undefined,
                skills: formData.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean),
            };

            // Remove age if empty
            if (updatedData.age === undefined) {
                delete updatedData.age;
            }

            const response = await axiosClient.patch(
                "/profile/edit",
                updatedData
            );

            // Adjust according to your backend response
            const updatedUser = response.data.data;

            dispatch(addUser(updatedUser));

            setFormData((prev) => ({
                ...prev,
                ...updatedUser,
                skills: updatedUser.skills?.join(", ") || "",
            }));

            setSelectedImage(null);
            setMessage("Profile updated successfully!");

        } catch (err) {
            console.log("Profile update error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                "Unable to update profile. Please try again."
            );
        } finally {
            setIsLoading(false);
        }
    };

    // Reset form
    const handleReset = () => {
        if (user) {
            setFormData({
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                age: user.age || "",
                gender: user.gender || "",
                about: user.about || "",
                photoUrl: user.photoUrl || "",
                skills: user.skills?.join(", ") || "",
            });
        }

        setSelectedImage(null);
        setMessage("");
        setError("");
    };

    const imagePreview = selectedImage
        ? URL.createObjectURL(selectedImage)
        : formData.photoUrl;

    return (
        <div className="min-h-screen bg-base-200 px-4 py-10">
            <div className="max-w-5xl mx-auto">

                {/* Page Heading */}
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

                        {/* Profile Preview */}
                        <div className="md:col-span-1">
                            <div className="card bg-base-100 shadow-xl">
                                <div className="card-body items-center text-center">

                                    <div className="avatar">
                                        <div className="w-36 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
                                            {imagePreview ? (
                                                <img
                                                    src={imagePreview}
                                                    alt="Profile"
                                                />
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
                                            {formData.about ||
                                                "Your bio will appear here."}
                                        </p>
                                    </div>

                                    <div className="w-full text-left mt-4">
                                        <h3 className="font-semibold mb-2">
                                            Skills
                                        </h3>

                                        <div className="flex flex-wrap gap-2">
                                            {formData.skills
                                                .split(",")
                                                .filter((skill) => skill.trim())
                                                .map((skill, index) => (
                                                    <span
                                                        key={index}
                                                        className="badge badge-primary badge-outline"
                                                    >
                                                        {skill.trim()}
                                                    </span>
                                                ))}
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* Edit Form */}
                        <div className="md:col-span-2">
                            <div className="card bg-base-100 shadow-xl">
                                <div className="card-body">

                                    <h2 className="text-xl font-bold mb-2">
                                        Personal Information
                                    </h2>

                                    {/* First and Last Name */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <div>
                                            <label className="label">
                                                First Name
                                            </label>

                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                placeholder="Enter first name"
                                                className="input input-bordered w-full"
                                                required
                                            />
                                        </div>

                                        <div>
                                            <label className="label">
                                                Last Name
                                            </label>

                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                placeholder="Enter last name"
                                                className="input input-bordered w-full"
                                            />
                                        </div>

                                    </div>

                                    {/* Age and Gender */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                        <div>
                                            <label className="label">
                                                Age
                                            </label>

                                            <input
                                                type="number"
                                                name="age"
                                                min="18"
                                                value={formData.age}
                                                onChange={handleChange}
                                                placeholder="Enter age"
                                                className="input input-bordered w-full"
                                            />
                                        </div>

                                        <div>
                                            <label className="label">
                                                Gender
                                            </label>

                                            <select
                                                name="gender"
                                                value={formData.gender}
                                                onChange={handleChange}
                                                className="select select-bordered w-full"
                                            >
                                                <option value="">
                                                    Select Gender
                                                </option>
                                                <option value="Male">
                                                    Male
                                                </option>
                                                <option value="Female">
                                                    Female
                                                </option>
                                                <option value="Other">
                                                    Other
                                                </option>
                                            </select>
                                        </div>

                                    </div>

                                    {/* Profile Image */}
                                    <div>
                                        <label className="label">
                                            Profile Image
                                        </label>

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            className="file-input file-input-bordered file-input-primary w-full"
                                        />
                                    </div>

                                    {/* Photo URL */}
                                    <div>
                                        <label className="label">
                                            Profile Image URL
                                        </label>

                                        <input
                                            type="url"
                                            name="photoUrl"
                                            value={formData.photoUrl}
                                            onChange={(e) => {
                                                handleChange(e);
                                                setSelectedImage(null);
                                            }}
                                            placeholder="Enter image URL"
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    {/* About */}
                                    <div>
                                        <label className="label">
                                            About Me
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
                                            Interests & Skills
                                        </label>

                                        <input
                                            type="text"
                                            name="skills"
                                            value={formData.skills}
                                            onChange={handleChange}
                                            placeholder="React, JavaScript, Node.js..."
                                            className="input input-bordered w-full"
                                        />

                                        <p className="text-xs text-base-content/50 mt-1">
                                            Separate skills using commas.
                                        </p>
                                    </div>

                                    {/* Success Message */}
                                    {message && (
                                        <div className="alert alert-success mt-3">
                                            <span>{message}</span>
                                        </div>
                                    )}

                                    {/* Error Message */}
                                    {error && (
                                        <div className="alert alert-error mt-3">
                                            <span>{error}</span>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap justify-end gap-3 mt-6">

                                        <button
                                            type="button"
                                            onClick={handleReset}
                                            disabled={isLoading}
                                            className="btn btn-ghost"
                                        >
                                            Reset
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="btn btn-primary px-8"
                                        >
                                            {isLoading
                                                ? "Saving..."
                                                : "Save Profile"}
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
