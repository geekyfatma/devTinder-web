import React, { useState } from "react";
import axiosClient from "../utils/axiosClient";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "../utils/feedSlice";

const UserCard = ({ user }) => {

    const {
        _id,
        firstName,
        lastName,
        age,
        about,
        skills,
        photoUrl,
        gender
    } = user;

    const [isLoading, setIsLoading] = useState(false);

    const dispatch = useDispatch();

    const handleSendRequest = async (status, userId) => {
        try {
            setIsLoading(true);

            const res = await axiosClient.post(
                `/request/send/${status}/${userId}`,
                {}
            );

            console.log(res.data);

            dispatch(removeUserFromFeed(userId));

        } catch (err) {
            console.log(err.response?.data || err.message);
        } finally {
            setIsLoading(false);
        }
    };
    return (
        <div className="w-full max-w-sm bg-base-100 rounded-3xl overflow-hidden shadow-xl border border-base-300 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            {/* Profile Image */}
            <div className="relative h-80">

                <img
                    src={
                        photoUrl ||
                        "https://placehold.co/500x600?text=User+Profile"
                    }
                    alt={firstName}
                    className="w-full h-full object-cover"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Online Badge */}
                <div className="absolute top-4 right-4">
                    <span className="bg-green-500 text-white text-xs px-3 py-1.5 rounded-full">
                        ● Discover
                    </span>
                </div>

                {/* User Name */}
                <div className="absolute bottom-5 left-5 text-white">

                    <h2 className="text-3xl font-bold capitalize">
                        {firstName} {lastName}
                        {age && <span className="text-xl font-medium">, {age}</span>}
                    </h2>

                    {gender && (
                        <p className="text-sm text-gray-200 capitalize mt-1">
                            {gender}
                        </p>
                    )}

                </div>
            </div>

            {/* Profile Details */}
            <div className="p-5 space-y-4">

                {/* About */}
                <div>
                    <h3 className="font-bold text-lg mb-2">
                        About Me
                    </h3>

                    <p className="text-sm text-base-content/70 leading-relaxed">
                        {about || "This user hasn't added a bio yet."}
                    </p>
                </div>

                {/* Skills */}
                <div>
                    <h3 className="font-bold text-lg mb-3">
                        Skills & Interests
                    </h3>

                    <div className="flex flex-wrap gap-2">
                        {skills?.length > 0 ? (
                            skills.map((skill, index) => (
                                <span
                                    key={index}
                                    className="badge badge-primary badge-outline px-3 py-3"
                                >
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <span className="text-sm text-base-content/50">
                                No skills added yet
                            </span>
                        )}
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-3">

                <button
    className="btn btn-outline btn-error flex-1 rounded-xl"
    onClick={() => handleSendRequest("ignored", _id)}
    disabled={isLoading}
>
    {isLoading ? "Loading..." : "✕ Ignore"}
</button>

<button
    className="btn btn-primary flex-1 rounded-xl"
    onClick={() => handleSendRequest("interested", _id)}
    disabled={isLoading}
>
    {isLoading ? "Loading..." : "♥ Interested"}
</button>

                </div>

            </div>
        </div>
    );
};

export default UserCard;


